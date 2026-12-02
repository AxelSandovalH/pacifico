"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Luz bajo el agua: haces de sol que bajan desde la superficie, cáusticas que
 * se mueven con el oleaje y partículas suspendidas que suben despacio.
 * La fuente de luz sigue suavemente al mouse.
 */

const quadVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const quadFragment = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform vec2 uRes;
  uniform vec2 uLight;
  uniform float uIntensity;
  varying vec2 vUv;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 45758.5453); }

  // Patrón de cáusticas: el plano se deforma varias veces y las crestas
  // de la interferencia quedan como líneas de luz finas.
  float caustic(vec2 p, float t) {
    vec2 q = p;
    for (int i = 0; i < 5; i++) {
      float fi = float(i);
      q += vec2(
        sin(q.y * 1.25 + t * 0.55 + fi * 1.9),
        cos(q.x * 1.10 - t * 0.48 + fi * 2.7)
      ) * 0.42;
    }
    float v = abs(sin(q.x) + sin(q.y)) * 0.5;
    return pow(1.0 - v, 9.0);
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uRes.x / max(uRes.y, 1.0);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y);

    // Profundidad: más claro arriba, abismo abajo
    vec3 surface = vec3(0.075, 0.18, 0.42);
    vec3 mid = vec3(0.027, 0.075, 0.19);
    vec3 abyss = vec3(0.008, 0.016, 0.04);
    vec3 col = mix(abyss, mid, smoothstep(0.0, 0.7, uv.y));
    col = mix(col, surface, smoothstep(0.62, 1.05, uv.y) * 0.85);

    // Haces de luz desde un punto sobre la superficie
    vec2 src = vec2((uLight.x - 0.5) * aspect * 0.6, 1.35);
    vec2 d = p - src;
    float ang = atan(d.x, -d.y);
    float t = uTime;
    float rays = 0.0;
    rays += sin(ang * 23.0 + t * 0.35) * 0.5 + 0.5;
    rays *= sin(ang * 37.0 - t * 0.27 + 1.3) * 0.5 + 0.5;
    rays += (sin(ang * 11.0 + t * 0.18) * 0.5 + 0.5) * 0.45;
    float cone = smoothstep(0.75, 0.0, abs(ang));
    float fall = smoothstep(-0.1, 1.0, uv.y);
    col += vec3(0.38, 0.55, 1.0) * rays * cone * fall * 0.16 * uIntensity;

    // Cáusticas, más visibles cerca de la superficie
    float c = caustic(p * 3.2 + vec2(0.0, t * 0.05), t);
    c += caustic(p * 5.1 - vec2(t * 0.03, 0.0), t * 1.2) * 0.6;
    col += vec3(0.45, 0.65, 1.0) * c * smoothstep(0.2, 1.0, uv.y) * 0.22 * uIntensity;

    // Viñeta y grano fino
    float vig = smoothstep(1.25, 0.35, length((uv - vec2(0.5, 0.55)) * vec2(aspect * 0.8, 1.0)));
    col *= mix(0.55, 1.0, vig);
    col += (hash(uv * uRes + t) - 0.5) * 0.012;

    gl_FragColor = vec4(col, 1.0);
  }
`;

const particleVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aSeed;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    float t = uTime * (0.04 + aSeed * 0.05);
    p.y = mod(p.y + t + 6.0, 12.0) - 6.0;
    p.x += sin(uTime * 0.3 + aSeed * 40.0) * 0.12;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (1.0 + aSeed * 2.2) * uPixelRatio * (6.0 / -mv.z);
    vAlpha = (0.25 + aSeed * 0.6) * smoothstep(14.0, 4.0, -mv.z);
  }
`;

const particleFragment = /* glsl */ `
  varying float vAlpha;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    gl_FragColor = vec4(0.75, 0.85, 1.0, smoothstep(0.5, 0.0, r) * vAlpha);
  }
`;

export function Underwater({
  className = "",
  intensity = 1,
  particles = 900,
}: {
  className?: string;
  intensity?: number;
  particles?: number;
}) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false });
    } catch {
      return;
    }
    const dpr = Math.min(window.devicePixelRatio, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.autoClear = false;
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    // Fondo: un solo triángulo que cubre la pantalla
    const quadScene = new THREE.Scene();
    const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const quadUniforms = {
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(1, 1) },
      uLight: { value: new THREE.Vector2(0.5, 0.5) },
      uIntensity: { value: intensity },
    };
    const quadMat = new THREE.ShaderMaterial({
      vertexShader: quadVertex,
      fragmentShader: quadFragment,
      uniforms: quadUniforms,
      depthWrite: false,
      depthTest: false,
    });
    const quadGeo = new THREE.PlaneGeometry(2, 2);
    quadScene.add(new THREE.Mesh(quadGeo, quadMat));

    // Partículas suspendidas
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 40);
    camera.position.set(0, 0, 6);
    const pos = new Float32Array(particles * 3);
    const seeds = new Float32Array(particles);
    for (let i = 0; i < particles; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = -Math.random() * 10 + 2;
      seeds[i] = Math.random();
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    pGeo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    const pUniforms = { uTime: { value: 0 }, uPixelRatio: { value: dpr } };
    const pMat = new THREE.ShaderMaterial({
      vertexShader: particleVertex,
      fragmentShader: particleFragment,
      uniforms: pUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(pGeo, pMat);
    scene.add(points);

    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      quadUniforms.uRes.value.set(w, h);
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const target = new THREE.Vector2(0.5, 0.5);
    const onPointer = (e: PointerEvent) => {
      target.set(e.clientX / window.innerWidth, 1 - e.clientY / window.innerHeight);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(host);

    const render = (t: number) => {
      quadUniforms.uTime.value = t;
      pUniforms.uTime.value = t;
      quadUniforms.uLight.value.lerp(target, 0.03);
      camera.position.x = (quadUniforms.uLight.value.x - 0.5) * 0.6;
      camera.lookAt(0, 0, -4);
      renderer.clear();
      renderer.render(quadScene, quadCam);
      renderer.render(scene, camera);
    };

    const start = performance.now();
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (visible) render((performance.now() - start) / 1000);
    };
    if (reduceMotion) render(4);
    else tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      ro.disconnect();
      io.disconnect();
      quadGeo.dispose();
      quadMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [intensity, particles]);

  return <div ref={hostRef} aria-hidden className={className} />;
}
