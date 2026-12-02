"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Riel horizontal al estilo apple.com: tarjetas con snap, la primera alineada
 * con el contenedor de la página y botones ‹ › abajo a la derecha.
 */
export function Rail({ children, label }: { children: React.ReactNode; label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () =>
      setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const btn =
    "flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-lg text-mist transition hover:bg-white/20 disabled:cursor-default disabled:opacity-30 disabled:hover:bg-white/10";

  return (
    <div>
      <ul ref={track} aria-label={label} className="carousel flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2">
        {children}
      </ul>
      <div className="wrap mt-5 flex justify-end gap-3">
        <button type="button" className={btn} onClick={() => move(-1)} disabled={edge.start} aria-label="Anterior">
          ‹
        </button>
        <button type="button" className={btn} onClick={() => move(1)} disabled={edge.end} aria-label="Siguiente">
          ›
        </button>
      </div>
    </div>
  );
}
