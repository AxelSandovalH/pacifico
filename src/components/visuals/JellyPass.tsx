"use client";

import { useEffect, useRef } from "react";
import { OceanVideo } from "./OceanVideo";

/**
 * Medusas que nadan detrás del contenido de la página de Studio, como lo hacía
 * la mantarraya: las tarjetas, el hero y el pie las tapan, y solo se ven en los
 * huecos oscuros entre secciones. Son otras distintas a las del hero (clips de
 * Pexels): nunca hay más de un grupo en pantalla y se turnan:
 * - las verdes suben;
 * - el banco de medusas luna azules cruza de lado a lado (se voltea cuando va
 *   hacia la izquierda).
 * Sobre la ruta se mueven como medusa y no como imagen pegada: avanzan a
 * pulsos (cada contracción las empuja y entre una y otra casi se detienen), se
 * mecen a los lados, se inclinan hacia donde se mecen y se acercan o alejan.
 *
 * No salen mientras el hero ocupa la pantalla, no reciben clics y su fondo negro
 * desaparece con el modo "screen". Con movimiento reducido no aparecen.
 */

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const smooth = (t: number) => t * t * (3 - 2 * t);
const TAU = Math.PI * 2;

type Kind = "verde" | "luna";

/** Trayecto de una pasada (coordenadas de la esquina del cuadro) */
function route(kind: Kind, w: number, h: number, bw: number, bh: number) {
  if (kind === "verde") {
    const x = rand(0.04, 0.96) * w - bw / 2;
    return {
      from: { x, y: h + bh * 0.05 },
      to: { x: x + rand(-0.05, 0.05) * w, y: -bh * 1.05 },
      ms: rand(11000, 14000),
      flip: false,
    };
  }
  const y = rand(0.12, 0.7) * h - bh / 2;
  const ltr = Math.random() < 0.5;
  const [x0, x1] = ltr ? [-bw * 1.05, w + bw * 0.05] : [w + bw * 0.05, -bw * 1.05];
  return {
    from: { x: x0, y },
    to: { x: x1, y: y + rand(-0.1, 0.1) * h },
    ms: rand(13000, 17000),
    flip: !ltr,
  };
}

export function JellyPass() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = stage.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const boxes = {
      verde: root.querySelector<HTMLDivElement>('[data-jelly="verde"]')!,
      luna: root.querySelector<HTMLDivElement>('[data-jelly="luna"]')!,
    };

    let timer = 0;
    let frame = 0;
    let next: Kind = Math.random() < 0.5 ? "verde" : "luna";
    const later = (ms: number) => {
      timer = window.setTimeout(swim, ms);
    };

    function swim() {
      // Espera mientras el hero sigue a la vista o la pestaña está oculta
      const hero = document.getElementById("inicio");
      if (document.hidden || (hero && hero.getBoundingClientRect().bottom > window.innerHeight * 0.4)) return later(1500);

      const kind = next;
      next = kind === "verde" ? "luna" : "verde";
      const el = boxes[kind];
      const video = el.querySelector("video")!;
      const { from, to, ms, flip } = route(kind, window.innerWidth, window.innerHeight, el.offsetWidth, el.offsetHeight);
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const len = Math.hypot(dx, dy);
      const [ux, uy] = [dx / len, dy / len];
      const [nx, ny] = [-uy, ux];

      // Vaivén: amplitud y cuántas curvas hace en la pasada
      const sway = rand(18, 40);
      const waves = rand(0.8, 1.6);
      const phase = rand(0, TAU);
      // Pulso: cada contracción empuja; entre una y otra casi se detiene
      const beat = rand(1700, 2300);
      const surge = 0.8 * (beat / (TAU * ms));
      // Profundidad: se acerca o se aleja
      const near = rand(0.95, 1.1);
      const far = rand(0.6, 0.75);
      const [s0, s1] = Math.random() < 0.5 ? [far, near] : [near, far];

      el.style.setProperty("--flip", flip ? "-1" : "1");
      video.currentTime = rand(0, 3);
      video.play().catch(() => {});
      // Si la pestaña se oculta, la pasada sigue donde iba al volver (sin saltos)
      let last = performance.now();
      let elapsed = 0;

      const step = (now: number) => {
        elapsed += Math.min(now - last, 100);
        last = now;
        const t = elapsed / ms;
        if (t >= 1) {
          el.style.opacity = "0";
          video.pause();
          later(rand(2500, 5000));
          return;
        }
        const pulse = Math.sin((TAU * elapsed) / beat);
        const p = Math.min(1, Math.max(0, t + surge * pulse));
        const curve = TAU * waves * p + phase;
        const side = sway * Math.sin(curve);
        const lean = (0.45 * Math.atan((sway * TAU * waves * Math.cos(curve)) / len) * 180) / Math.PI;
        const s = s0 + (s1 - s0) * smooth(p) + 0.02 * pulse;
        const x = from.x + ux * len * p + nx * side;
        const y = from.y + uy * len * p + ny * side;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${(kind === "verde" ? lean : -lean * 0.6).toFixed(2)}deg) scale(${s.toFixed(3)})`;
        // Tenue para no tapar los textos que pasan encima, y aún más cuando está lejos
        el.style.opacity = (0.22 + 0.16 * Math.min(1, (s - 0.5) / 0.55)).toFixed(3);
        frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }

    later(rand(1500, 4000));
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={stage} aria-hidden className="jelly-pass pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div data-jelly="verde" className="jelly jelly-verde">
        <OceanVideo name="medusa-verde" autoPlay={false} className="jelly-video" />
      </div>
      <div data-jelly="luna" className="jelly jelly-luna">
        <OceanVideo name="medusa-luna" autoPlay={false} className="jelly-video" />
      </div>
    </div>
  );
}
