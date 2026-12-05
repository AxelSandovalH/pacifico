"use client";

import { Children } from "react";
import { useHScroll } from "@/hooks/useHScroll";

/**
 * "Cómo trabajamos" en scroll horizontal: en escritorio la sección se queda fija
 * y, al bajar, las tarjetas avanzan de lado; la que está al centro se enciende.
 * En celular es un riel normal que se desliza con el dedo.
 */
export function ProcessScroll({ head, children }: { head: React.ReactNode; children: React.ReactNode }) {
  const { outer, track, pinned, runway, progress } = useHScroll();
  const count = Children.count(children);
  const active = Math.min(count - 1, Math.round(progress * (count - 1)));

  const items = Children.toArray(children);

  return (
    <div ref={outer} className="relative" style={pinned ? { height: `calc(100svh + ${runway}px)` } : undefined}>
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
              className={`process-card w-[78vw] shrink-0 snap-start sm:w-[340px] lg:w-[420px] ${k === active ? "" : "md:brightness-[0.6]"}`}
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
