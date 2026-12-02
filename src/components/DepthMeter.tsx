"use client";

import { useEffect, useRef } from "react";

/**
 * Profundímetro: al bajar por la página "te sumerges" en el Pacífico.
 * Muestra la profundidad (0 a 4,280 m, la profundidad media del océano)
 * y el nombre de la sección en la que estás.
 */
const MAX_DEPTH = 4280;

export function DepthMeter() {
  const depthRef = useRef<HTMLSpanElement>(null);
  const zoneRef = useRef<HTMLSpanElement>(null);
  const markRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const zones = Array.from(document.querySelectorAll<HTMLElement>("[data-zone]"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      const depth = Math.round(p * MAX_DEPTH);
      if (depthRef.current) depthRef.current.textContent = depth.toLocaleString("es-MX");
      if (markRef.current) markRef.current.style.transform = `translateY(${p * 100}%)`;
      const mid = window.innerHeight * 0.5;
      const current = zones.filter((z) => z.getBoundingClientRect().top <= mid).pop();
      if (zoneRef.current) zoneRef.current.textContent = current?.dataset.zone ?? zones[0]?.dataset.zone ?? "";
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 items-center gap-4 lg:flex"
    >
      <div className="text-right">
        <p className="label text-haze/80">
          <span ref={zoneRef} />
        </p>
        <p className="mt-1 font-mono text-xs tabular-nums text-mist/90">
          −<span ref={depthRef}>0</span> m
        </p>
      </div>
      <div className="relative h-40 w-px bg-white/15">
        <span ref={markRef} className="absolute inset-x-0 top-0 block h-full">
          <span className="absolute -left-[3px] top-0 h-[7px] w-[7px] rounded-full bg-sky shadow-[0_0_12px_2px_rgba(91,140,255,0.7)]" />
        </span>
      </div>
    </div>
  );
}
