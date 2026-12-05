"use client";

import { useEffect, useRef } from "react";
import { OceanVideo } from "./OceanVideo";

/**
 * Una mantarraya que nada detrás del contenido de la página, como en agua
 * abierta: las tarjetas, el hero y el pie la tapan, y solo se ve en los huecos
 * oscuros entre secciones. Nunca hay más de una en pantalla.
 *
 * Cada pasada elige al azar una de dos rutas:
 * - vertical: sube desde abajo o baja desde arriba;
 * - horizontal: cruza de un lado al otro.
 * Siempre va hacia donde apunta la cabeza, casi en línea recta (una deriva
 * leve), y se acerca o se aleja poco a poco. Así se ve nadar, no deslizarse
 * como una imagen pegada.
 *
 * No sale mientras el hero ocupa la pantalla, no recibe clics y su fondo negro
 * desaparece con el modo "screen". Con movimiento reducido no aparece.
 */

const rand = (a: number, b: number) => a + Math.random() * (b - a);

type Point = { x: number; y: number };

/** Trayecto de una pasada: inicio, fin y cuánto dura */
function route(w: number, h: number, size: number): { from: Point; to: Point; ms: number } {
  const out = size * 1.3;
  if (Math.random() < 0.5) {
    // Vertical: la columna se mueve apenas a un lado mientras nada
    const x = rand(w * 0.08, w * 0.78);
    const drift = rand(-0.05, 0.05) * w;
    const up = Math.random() < 0.6;
    const [y0, y1] = up ? [h + out * 0.3, -out] : [-out, h + out * 0.3];
    return { from: { x, y: y0 }, to: { x: x + drift, y: y1 }, ms: rand(13000, 17000) };
  }
  // Horizontal: cruza con una leve subida o bajada
  const y = rand(h * 0.12, h * 0.62);
  const drift = rand(-0.08, 0.08) * h;
  const ltr = Math.random() < 0.5;
  const [x0, x1] = ltr ? [-out, w + out * 0.3] : [w + out * 0.3, -out];
  return { from: { x: x0, y }, to: { x: x1, y: y + drift }, ms: rand(16000, 22000) };
}

export function MantaPass() {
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

      const { from, to, ms } = route(window.innerWidth, window.innerHeight, el.offsetWidth);
      // La cabeza del clip apunta hacia arriba: se gira hacia donde va
      const turn = (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI + 90;
      // Se acerca o se aleja a lo largo de la pasada
      const near = rand(1.0, 1.25);
      const far = rand(0.6, 0.78);
      const [s0, s1] = Math.random() < 0.5 ? [far, near] : [near, far];
      const frame = (p: Point, s: number, offset: number) => ({
        transform: `translate3d(${p.x}px, ${p.y}px, 0) rotate(${turn.toFixed(1)}deg) scale(${s.toFixed(2)})`,
        opacity: 0.5 + 0.5 * Math.min(1, (s - 0.5) / 0.6),
        offset,
      });
      const mid = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };

      video.play().catch(() => {});
      anim = el.animate([frame(from, s0, 0), frame(mid, (s0 + s1) / 2, 0.5), frame(to, s1, 1)], {
        duration: ms,
        easing: "linear",
        fill: "both",
      });
      anim.onfinish = () => {
        video.pause();
        later(rand(3000, 7000));
      };
    }

    later(rand(1500, 4000));
    return () => {
      clearTimeout(timer);
      anim?.cancel();
    };
  }, []);

  return (
    <div aria-hidden className="manta-pass pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div ref={box} className="absolute left-0 top-0 opacity-0">
        <div className="manta-bob">
          <OceanVideo name="manta" autoPlay={false} className="manta-video block" />
        </div>
      </div>
    </div>
  );
}
