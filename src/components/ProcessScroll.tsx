"use client";

import { Children, useEffect, useRef, useState } from "react";

/**
 * "Cómo trabajamos" en scroll horizontal: en escritorio la sección se queda fija
 * y, al bajar, las tarjetas avanzan de lado; la que está al centro se enciende.
 * En celular (o con "reducir movimiento") es un riel normal que se desliza con el dedo.
 */
export function ProcessScroll({ head, children }: { head: React.ReactNode; children: React.ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [pinned, setPinned] = useState(false);
  const [dist, setDist] = useState(0);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const count = Children.count(children);

  // Fija la sección solo en pantallas anchas y sin "reducir movimiento"
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPinned(wide.matches && !calm.matches);
    update();
    wide.addEventListener("change", update);
    calm.addEventListener("change", update);
    return () => {
      wide.removeEventListener("change", update);
      calm.removeEventListener("change", update);
    };
  }, []);

  // Distancia que tiene que recorrer el riel para mostrar la última tarjeta
  useEffect(() => {
    const t = track.current;
    if (!t || !pinned) return;
    const measure = () => {
      const pad = parseFloat(getComputedStyle(t).paddingLeft) || 0;
      setDist(Math.max(0, t.scrollWidth - window.innerWidth + pad));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pinned]);

  // El scroll vertical mueve el riel de lado
  useEffect(() => {
    const o = outer.current;
    const t = track.current;
    if (!o || !t || !pinned) {
      if (t) t.style.transform = "";
      return;
    }
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = o.getBoundingClientRect();
        const total = r.height - window.innerHeight;
        const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
        t.style.transform = `translate3d(${-p * dist}px,0,0)`;
        setProgress(p);
        setActive(Math.min(count - 1, Math.round(p * (count - 1))));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pinned, dist, count]);

  // En celular, la tarjeta activa es la que está más a la vista dentro del riel
  useEffect(() => {
    const t = track.current;
    if (!t || pinned) return;
    const onScroll = () => {
      const max = t.scrollWidth - t.clientWidth;
      const p = max > 0 ? t.scrollLeft / max : 0;
      setProgress(p);
      setActive(Math.min(count - 1, Math.round(p * (count - 1))));
    };
    onScroll();
    t.addEventListener("scroll", onScroll, { passive: true });
    return () => t.removeEventListener("scroll", onScroll);
  }, [pinned, count]);

  const items = Children.toArray(children);

  return (
    <div ref={outer} className="relative" style={pinned ? { height: `calc(100svh + ${dist}px)` } : undefined}>
      <div className={pinned ? "sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-14" : ""}>
        {head}
        <ul
          ref={track}
          aria-label="Cómo trabajamos"
          className={`process-track mt-10 flex gap-5 pl-[max(1.5rem,calc((100vw-1200px)/2))] pr-6 ${
            pinned ? "w-max will-change-transform" : "carousel snap-x snap-mandatory overflow-x-auto pb-2"
          }`}
        >
          {items.map((child, k) => (
            <li
              key={k}
              data-active={k === active ? "" : undefined}
              className={`process-card w-[78vw] shrink-0 snap-start sm:w-[340px] lg:w-[420px] ${k === active ? "" : "md:opacity-60"}`}
            >
              {child}
            </li>
          ))}
        </ul>
        <div className="wrap mt-6 flex items-center gap-4">
          <span className="text-sm font-medium tabular-nums text-mist">
            {String(active + 1).padStart(2, "0")}
            <span className="text-haze"> / {String(count).padStart(2, "0")}</span>
          </span>
          <span className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/15">
            <span className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-sky" style={{ transform: `scaleX(${Math.max(0.04, progress)})` }} />
          </span>
        </div>
      </div>
    </div>
  );
}
