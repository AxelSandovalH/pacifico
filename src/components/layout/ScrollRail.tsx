"use client";

import { useEffect, useRef, useState } from "react";

/**
 * El recorrido de la página: una barra fina bajo el encabezado que avanza con el
 * scroll y, en pantallas anchas, un medidor de profundidad a la derecha. Bajar
 * por la página es bajar en el océano: cada capítulo tiene su profundidad, la
 * lectura de arriba cambia en vivo y el marcador baja por la escala. Sirve para
 * saltar a cualquier capítulo.
 */

/** Capítulos de cada página (el id de su sección y su nombre) */
export type Chapter = { id: string; label: string };

/** Profundidad al final de la página, en metros */
const BOTTOM = 1000;
/** Manzanillo, Colima */
const COORDS = ["19°04′ N", "104°19′ O"];

const meters = (p: number) => Math.round((p * BOTTOM) / 10) * 10;

export function ScrollRail({ chapters }: { chapters: Chapter[] }) {
  const bar = useRef<HTMLSpanElement>(null);
  const gauge = useRef<HTMLDivElement>(null);
  const reading = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState("inicio");
  // Dónde cae cada capítulo en la página, de 0 (arriba) a 1 (abajo)
  const [marks, setMarks] = useState<Record<string, number>>({});

  // Avance: escribe variables CSS y la lectura, sin volver a renderizar
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.current?.style.setProperty("--p", String(p));
      gauge.current?.style.setProperty("--p", String(p));
      if (reading.current) reading.current.textContent = `${Math.round(p * BOTTOM)} m`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Profundidad de cada capítulo; se recalcula si la página cambia de alto
  useEffect(() => {
    const measure = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const next: Record<string, number> = {};
      for (const c of chapters) {
        const el = document.getElementById(c.id);
        if (!el || max <= 0) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        next[c.id] = c.id === "inicio" ? 0 : Math.min(1, Math.max(0, top / max));
      }
      setMarks(next);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    return () => ro.disconnect();
  }, [chapters]);

  // Capítulo actual: el que cruza la mitad de la pantalla
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const c of chapters) {
      const el = document.getElementById(c.id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [chapters]);

  return (
    <>
      <span aria-hidden className="pointer-events-none fixed inset-x-0 top-14 z-50 h-[2px]">
        <span ref={bar} className="scroll-progress block h-full bg-gradient-to-r from-[#5b93ff] via-[#2dd4bf] to-[#a78bfa]" />
      </span>

      <nav
        aria-label="Capítulos de la página"
        className="fixed right-6 top-1/2 z-40 hidden h-[62vh] -translate-y-1/2 flex-col items-end text-right tabular-nums [text-shadow:0_0_10px_#000,0_0_4px_#000] min-[1440px]:flex"
      >
        {/* Posición y lectura en vivo */}
        <div aria-hidden className="text-[10px] uppercase leading-[1.5] tracking-[0.16em] text-white/35">
          {COORDS.map((c) => (
            <span key={c} className="block">
              {c}
            </span>
          ))}
        </div>
        <div aria-hidden className="mb-4 mt-3 flex items-baseline gap-1.5">
          <span className="text-[10px] uppercase tracking-[0.16em] text-white/40">Prof.</span>
          <span ref={reading} className="text-[15px] font-medium text-white">
            0 m
          </span>
        </div>

        {/* Escala: la línea baja con el scroll; cada capítulo es una marca */}
        <div ref={gauge} className="relative w-full flex-1">
          <span aria-hidden className="absolute inset-y-0 right-0 w-px bg-white/15" />
          <span
            aria-hidden
            className="absolute right-0 top-0 w-px bg-gradient-to-b from-[#5b93ff] to-[#2dd4bf]"
            style={{ height: "calc(var(--p, 0) * 100%)" }}
          />
          <span
            aria-hidden
            className="absolute right-[-3px] h-[7px] w-[7px] -translate-y-1/2 rounded-full bg-[#2dd4bf] shadow-[0_0_12px_#2dd4bf]"
            style={{ top: "calc(var(--p, 0) * 100%)" }}
          />
          <ol>
            {chapters.map((c) => {
              const on = c.id === active;
              const at = marks[c.id] ?? 0;
              return (
                <li key={c.id} className="absolute right-0 -translate-y-1/2" style={{ top: `${at * 100}%` }}>
                  <a
                    href={c.id === "inicio" ? "#top" : `#${c.id}`}
                    aria-current={on ? "location" : undefined}
                    className="group flex items-center gap-2.5 py-1"
                  >
                    <span
                      className={`whitespace-nowrap text-[12px] font-medium transition duration-300 ${
                        on ? "text-mist opacity-100" : "translate-x-1 text-haze opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      }`}
                    >
                      {c.label}
                    </span>
                    <span className={`w-12 text-[10px] tracking-[0.08em] transition ${on ? "text-[#2dd4bf]" : "text-white/35 group-hover:text-white/70"}`}>
                      {meters(at)} m
                    </span>
                    <span
                      aria-hidden
                      className={`block h-px transition-all duration-300 ${on ? "w-4 bg-[#2dd4bf]" : "w-2 bg-white/30 group-hover:w-3 group-hover:bg-white/70"}`}
                    />
                  </a>
                </li>
              );
            })}
          </ol>
        </div>
      </nav>
    </>
  );
}
