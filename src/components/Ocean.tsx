"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Océano generativo: una superficie de agua dibujada con líneas finas,
 * como curvas de nivel. Se mueve con el tiempo, el mouse y el scroll.
 */

const ROWS = 64;
const COLS = 180;
const WIDTH = 16;
const DEPTH = 14;

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScroll;
  varying float vDepth;
  varying float vHeight;

  float wave(vec2 p, float t) {
    float h = 0.0;
    h += sin(p.x * 0.55 + t * 0.55) * 0.22;
    h += sin(p.y * 0.85 - t * 0.75 + p.x * 0.2) * 0.16;
    h += sin((p.x + p.y) * 1.35 + t * 1.1) * 0.06;
    h += sin(p.x * 2.6 - p.y * 1.7 - t * 1.6) * 0.025;
    return h;
  }

  void main() {
    vec3 pos = position;
    float t = uTime;
    float h = wave(pos.xz, t) * (1.0 + uScroll * 1.6);

    // Onda que sigue al mouse
    vec2 m = vec2(uMouse.x * 6.0, -4.0 + uMouse.y * 3.0);
    float d = distance(pos.xz, m);
    h += sin(d * 3.2 - t * 3.0) * 0.12 * exp(-d * 0.55);

    pos.y += h;
    vHeight = h;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  varying float vDepth;
  varying float vHeight;

  void main() {
    float fadeFar = 1.0 - smoothstep(4.0, 15.0, vDepth);
    float fadeNear = smoothstep(0.6, 2.4, vDepth);
    float crest = 0.55 + smoothstep(-0.2, 0.35, vHeight) * 0.45;
    gl_FragColor = vec4(uColor, fadeFar * fadeNear * crest * 0.55);
  }
`;

function buildGeometry() {
  const segmentsPerRow = COLS - 1;
  const positions = new Float32Array(ROWS * segmentsPerRow * 2 * 3);
  let i = 0;
  for (let r = 0; r < ROWS; r++) {
    const z = -(r / (ROWS - 1)) * DEPTH + 1.5;
    for (let c = 0; c < segmentsPerRow; c++) {
      const x0 = (c / (COLS - 1) - 0.5) * WIDTH;
      const x1 = ((c + 1) / (COLS - 1) - 0.5) * WIDTH;
      positions[i++] = x0;
      positions[i++] = 0;
      positions[i++] = z;
      positions[i++] = x1;
      positions[i++] = 0;
      positions[i++] = z;
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  return geometry;
}

export function Ocean({ className = "" }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return; // Sin WebGL: queda el fondo negro
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 50);
    camera.position.set(0, 1.55, 3.2);
    camera.lookAt(0, -0.1, -4);

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
      uColor: { value: new THREE.Color("#a9c2ff") },
    };
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      transparent: true,
      depthWrite: false,
    });
    const geometry = buildGeometry();
    const lines = new THREE.LineSegments(geometry, material);
    scene.add(lines);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    // Mouse suavizado
    const target = new THREE.Vector2(0, 0);
    const onPointer = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      target.set(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -(((e.clientY - rect.top) / rect.height) * 2 - 1),
      );
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(host);

    const start = performance.now();
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const rect = host.getBoundingClientRect();
      const progress = Math.min(Math.max(-rect.top / Math.max(rect.height, 1), 0), 1);
      uniforms.uTime.value = (performance.now() - start) / 1000;
      uniforms.uMouse.value.lerp(target, 0.05);
      uniforms.uScroll.value += (progress - uniforms.uScroll.value) * 0.1;
      camera.position.x = uniforms.uMouse.value.x * 0.35;
      camera.position.y = 1.55 - progress * 0.6;
      camera.lookAt(0, -0.1, -4);
      renderer.render(scene, camera);
    };

    if (reduceMotion) {
      uniforms.uTime.value = 2.0;
      renderer.render(scene, camera);
    } else {
      tick();
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      ro.disconnect();
      io.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} aria-hidden className={className} />;
}
