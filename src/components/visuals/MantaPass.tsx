"use client";

import { useEffect, useRef } from "react";
import { OceanVideo } from "./OceanVideo";

/**
 * Una mantarraya que nada detrás del contenido de la página, como en agua
 * abierta: las tarjetas, el hero y el pie la tapan, y solo se ve en los huecos
 * oscuros entre secciones. Nunca hay más de una en pantalla.
 *
 * Cada pasada elige al azar una ruta vertical (sube o baja) u horizontal (cruza
 * de lado a lado). Sobre esa ruta nada como un animal y no como una imagen:
 * - serpentea con suavidad a los lados y se inclina hacia donde gira;
 * - avanza a impulsos, más rápido en cada aleteo y un poco más lento entre uno y otro;
 * - se acerca o se aleja poco a poco (cambia de tamaño y de brillo).
 * El movimiento se calcula cuadro a cuadro.
 *
 * No sale mientras el hero ocupa la pantalla, no recibe clics y su fondo negro
 * desaparece con el modo "screen". Con movimiento reducido no aparece.
 */

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const smooth = (t: number) => t * t * (3 - 2 * t);
const TAU = Math.PI * 2;

type Point = { x: number; y: number };

/** Trayecto de una pasada: inicio, fin y cuánto dura */
function route(w: number, h: number, size: number): { from: Point; to: Point; ms: number } {
  const out = size * 1.3;
  if (Math.random() < 0.5) {
    // Vertical: la columna se corre apenas mientras nada
    const x = rand(w * 0.08, w * 0.78);
    const up = Math.random() < 0.6;
    const [y0, y1] = up ? [h + out * 0.3, -out] : [-out, h + out * 0.3];
    return { from: { x, y: y0 }, to: { x: x + rand(-0.06, 0.06) * w, y: y1 }, ms: rand(14000, 19000) };
  }
  // Horizontal: cruza con una leve subida o bajada
  const y = rand(h * 0.12, h * 0.62);
  const ltr = Math.random() < 0.5;
  const [x0, x1] = ltr ? [-out, w + out * 0.3] : [w + out * 0.3, -out];
  return { from: { x: x0, y }, to: { x: x1, y: y + rand(-0.1, 0.1) * h }, ms: rand(18000, 25000) };
}

export function MantaPass() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    const video = el?.querySelector("video");
    if (!el || !video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer = 0;
    let frame = 0;
    const later = (ms: number) => {
      timer = window.setTimeout(swim, ms);
    };

    function swim() {
      if (!el || !video) return;
      // Espera mientras el hero sigue a la vista o la pestaña está oculta
      const hero = document.getElementById("inicio");
      if (document.hidden || (hero && hero.getBoundingClientRect().bottom > window.innerHeight * 0.4)) return later(1500);

      const { from, to, ms } = route(window.innerWidth, window.innerHeight, el.offsetWidth);
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const len = Math.hypot(dx, dy);
      const [ux, uy] = [dx / len, dy / len];
      // Perpendicular a la ruta: hacia ahí serpentea
      const [nx, ny] = [-uy, ux];
      // La cabeza del clip apunta hacia arriba: se gira hacia donde va
      const heading = (Math.atan2(dy, dx) * 180) / Math.PI + 90;

      // Serpenteo: amplitud y cuántas curvas hace en la pasada
      const sway = rand(24, 55);
      const waves = rand(1.1, 2.0);
      const phase = rand(0, TAU);
      // Aleteo: cada cuánto empuja y cuánto adelanta en cada impulso,
      // sin llegar nunca a ir hacia atrás
      const beat = rand(2300, 2900);
      const surge = 0.55 * (beat / (TAU * ms));
      // Profundidad: se acerca o se aleja
      const near = rand(1.0, 1.2);
      const far = rand(0.62, 0.78);
      const [s0, s1] = Math.random() < 0.5 ? [far, near] : [near, far];

      const start = performance.now();
      const step = (now: number) => {
        const elapsed = now - start;
        const t = elapsed / ms;
        if (t >= 1) {
          el.style.opacity = "0";
          video.pause();
          later(rand(3000, 7000));
          return;
        }
        const stroke = Math.sin((TAU * elapsed) / beat);
        const p = Math.min(1, Math.max(0, t + surge * stroke));
        const curve = TAU * waves * p + phase;
        const side = sway * Math.sin(curve);
        // Se inclina hacia donde serpentea, más un balanceo leve con cada aleteo
        const bank = (0.5 * Math.atan((sway * TAU * waves * Math.cos(curve)) / len) * 180) / Math.PI;
        const roll = 2.5 * Math.cos((TAU * elapsed) / beat);
        const s = s0 + (s1 - s0) * smooth(p) + 0.025 * stroke;
        const x = from.x + ux * len * p + nx * side;
        const y = from.y + uy * len * p + ny * side;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${(heading + bank + roll).toFixed(2)}deg) scale(${s.toFixed(3)})`;
        el.style.opacity = (0.5 + 0.5 * Math.min(1, (s - 0.5) / 0.6)).toFixed(3);
        frame = requestAnimationFrame(step);
      };

      video.play().catch(() => {});
      frame = requestAnimationFrame(step);
    }

    later(rand(1500, 4000));
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden className="manta-pass pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div ref={box} className="absolute left-0 top-0 opacity-0 will-change-transform">
        <OceanVideo name="manta" autoPlay={false} className="manta-video block" />
      </div>
    </div>
  );
}
