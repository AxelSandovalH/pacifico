"use client";

import { useEffect, useRef } from "react";
import { OceanVideo } from "./OceanVideo";

/**
 * Dos mantarrayas que nadan detrás del contenido de la página, como en agua
 * abierta: las tarjetas, el hero y el pie las tapan, y solo se ven en los huecos
 * oscuros entre secciones. Cada pasada inventa su propio trayecto: entra por una
 * orilla, serpentea por varios puntos al azar y sale por otra, girando hacia
 * donde nada y cambiando de tamaño (se acerca y se aleja) para dar profundidad.
 *
 * No salen mientras el hero ocupa la pantalla, no reciben clics y su fondo negro
 * desaparece con el modo "screen". Con movimiento reducido no aparecen.
 */

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];

type Edge = "left" | "right" | "top" | "bottom";

/** Un punto justo fuera de la pantalla en esa orilla */
function offscreen(edge: Edge, w: number, h: number, size: number) {
  const m = size * 1.2;
  if (edge === "left") return { x: -m, y: rand(h * 0.1, h * 0.8) };
  if (edge === "right") return { x: w + m * 0.3, y: rand(h * 0.1, h * 0.8) };
  if (edge === "top") return { x: rand(w * 0.1, w * 0.8), y: -m };
  return { x: rand(w * 0.1, w * 0.8), y: h + m * 0.3 };
}

const opposite: Record<Edge, Edge[]> = {
  left: ["right", "right", "top", "bottom"],
  right: ["left", "left", "top", "bottom"],
  top: ["bottom", "left", "right"],
  bottom: ["top", "left", "right"],
};

function Manta({ first }: { first: [number, number] }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    const video = el?.querySelector("video");
    if (!el || !video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer = 0;
    let anim: Animation | null = null;
    const later = (ms: number) => {
      timer = window.setTimeout(swim, ms);
    };

    function swim() {
      if (!el || !video) return;
      // Espera mientras el hero sigue a la vista o la pestaña está oculta
      const hero = document.getElementById("inicio");
      if (document.hidden || (hero && hero.getBoundingClientRect().bottom > window.innerHeight * 0.4)) return later(1500);

      const w = window.innerWidth;
      const h = window.innerHeight;
      const size = el.offsetWidth;
      const from = pick<Edge>(["left", "right", "left", "right", "top", "bottom"]);
      const to = pick(opposite[from]);

      // Entrada, 3 a 5 puntos al azar dentro de la pantalla y salida
      const pts = [offscreen(from, w, h, size)];
      const n = Math.round(rand(3, 5));
      for (let i = 0; i < n; i++) pts.push({ x: rand(w * 0.05, w * 0.85), y: rand(h * 0.05, h * 0.75) });
      pts.push(offscreen(to, w, h, size));

      // Distancia acumulada: el tiempo de cada tramo va según lo que mide
      const dist = [0];
      for (let i = 1; i < pts.length; i++) dist.push(dist[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
      const total = dist[dist.length - 1];

      // Gira hacia donde va (la cabeza del clip apunta arriba) sin dar vueltas de más
      let prev = 0;
      const heading = pts.map((p, i) => {
        const a = pts[Math.min(i + 1, pts.length - 1)];
        const b = pts[Math.max(i - 1, 0)];
        let deg = (Math.atan2(a.y - b.y, a.x - b.x) * 180) / Math.PI + 90;
        if (i > 0) while (deg - prev > 180) deg -= 360;
        if (i > 0) while (deg - prev < -180) deg += 360;
        prev = deg;
        return deg;
      });

      // Lejos: chica, tenue y un poco borrosa. Cerca: grande y nítida
      const frames = pts.map((p, i) => {
        const s = rand(0.4, 1.35);
        return {
          transform: `translate3d(${p.x}px, ${p.y}px, 0) rotate(${heading[i].toFixed(1)}deg) scale(${s.toFixed(2)})`,
          opacity: 0.4 + 0.6 * Math.min(1, (s - 0.35) / 0.8),
          filter: `blur(${Math.max(0, (1 - s) * 3).toFixed(1)}px)`,
          offset: dist[i] / total,
        };
      });

      video.play().catch(() => {});
      // Más o menos 110 a 190 px por segundo, nunca menos de 12 s
      anim = el.animate(frames, {
        duration: Math.max(12000, (total / rand(110, 190)) * 1000),
        easing: "ease-in-out",
        fill: "both",
      });
      anim.onfinish = () => {
        video.pause();
        later(rand(3000, 8000));
      };
    }

    later(rand(first[0], first[1]));
    return () => {
      clearTimeout(timer);
      anim?.cancel();
    };
  }, [first]);

  return (
    <div ref={box} className="absolute left-0 top-0 opacity-0">
      <div className="manta-bob">
        <OceanVideo name="manta" autoPlay={false} className="manta-video block" />
      </div>
    </div>
  );
}

const starts: [number, number][] = [
  [1500, 4000],
  [7000, 12000],
];

export function MantaPass() {
  return (
    <div aria-hidden className="manta-pass pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {starts.map((s, i) => (
        <Manta key={i} first={s} />
      ))}
    </div>
  );
}
