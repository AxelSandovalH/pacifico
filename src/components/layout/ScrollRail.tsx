"use client";

import { useEffect, useRef, useState } from "react";
import { scrollToY } from "@/lib/scroll";

/**
 * El recorrido de la página: una barra fina bajo el encabezado que avanza con el
 * scroll y una sonda de profundidad que es la barra de scroll (en celular, más
 * delgada y sin regla ni burbujas).
 *
 * Bajar por la página es bajar en el océano. La sonda ocupa la orilla derecha de
 * arriba abajo: el agua se oscurece con la profundidad, una regla marca cada
 * 50 m, y el marcador (lo que arrastras) baja con el scroll y dice a cuántos
 * metros vas. Cada capítulo es un punto en su profundidad: al pasar el mouse
 * dice cuál es y con un clic te lleva.
 * Reemplaza a la barra del navegador, así que se puede arrastrar y hacer clic.
 */

/** Capítulos de cada página (el id de su sección y su nombre) */
export type Chapter = { id: string; label: string };

/** Profundidad al final de la página, en metros */
const BOTTOM = 1000;
const ticks = Array.from({ length: BOTTOM / 50 + 1 }, (_, i) => i * 50);

export function ScrollRail({ chapters }: { chapters: Chapter[] }) {
  const bar = useRef<HTMLSpanElement>(null);
  const sonda = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reading = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState("inicio");
  // Dónde cae cada capítulo en la página, de 0 (arriba) a 1 (abajo)
  const [marks, setMarks] = useState<Record<string, number>>({});

  // La barra del navegador se esconde mientras la sonda está a la vista
  useEffect(() => {
    document.documentElement.classList.add("depth-scroll");
    return () => document.documentElement.classList.remove("depth-scroll");
  }, []);

  // Avance: variables CSS y la lectura, sin volver a renderizar
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const doc = document.documentElement.scrollHeight;
      const max = doc - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.current?.style.setProperty("--p", String(p));
      // El marcador mide lo que se ve de la página, como una barra de scroll
      const h = track.current?.offsetHeight ?? 0;
      const thumb = Math.max(44, (h * window.innerHeight) / doc);
      sonda.current?.style.setProperty("--p", String(p));
      sonda.current?.style.setProperty("--th", `${thumb}px`);
      if (reading.current) reading.current.textContent = `${Math.round(p * BOTTOM)} m`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const ro = new ResizeObserver(onScroll);
    ro.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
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

  // Arrastrar o hacer clic en la sonda mueve la página, como la barra del navegador
  const drag = (e: React.PointerEvent<HTMLDivElement>) => {
    const t = track.current;
    if (!t || !sonda.current || e.button !== 0) return;
    e.preventDefault();
    const thumb = parseFloat(sonda.current.style.getPropertyValue("--th")) || 44;
    const go = (y: number) => {
      const r = t.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (y - r.top - thumb / 2) / (r.height - thumb)));
      scrollToY(p * (document.documentElement.scrollHeight - window.innerHeight));
    };
    go(e.clientY);
    const move = (ev: PointerEvent) => go(ev.clientY);
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      document.documentElement.classList.remove("depth-drag");
    };
    document.documentElement.classList.add("depth-drag");
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  return (
    <>
      <span aria-hidden className="pointer-events-none fixed inset-x-0 top-14 z-50 h-[2px]">
        <span ref={bar} className="scroll-progress block h-full bg-gradient-to-r from-[#5b93ff] via-[#2dd4bf] to-[#a78bfa]" />
      </span>

      <div ref={sonda} className="sonda pointer-events-none fixed bottom-24 right-0 top-[4.25rem] z-40 w-10 tabular-nums lg:w-16">
        {/* Columna de agua: se puede arrastrar y hacer clic */}
        <div ref={track} onPointerDown={drag} aria-hidden className="pointer-events-auto absolute inset-y-0 right-0 w-5 cursor-ns-resize touch-none lg:w-7">
          <span className="sonda-agua absolute inset-y-0 right-[11px] w-[3px] rounded-full" />
          {/* Regla: cada 50 m una marca, más larga cada 200 m */}
          {ticks.map((m) => (
            <span
              key={m}
              className={`absolute right-[16px] hidden h-px -translate-y-1/2 lg:block ${m % 200 === 0 ? "w-2.5 bg-white/35" : "w-1.5 bg-white/15"}`}
              style={{ top: `${(m / BOTTOM) * 100}%` }}
            />
          ))}
          {/* Burbujas que suben por la columna */}
          <span className="sonda-burbuja hidden lg:block right-[10px] [animation-delay:0s]" />
          <span className="sonda-burbuja hidden lg:block right-[13px] [animation-delay:-3.5s]" />
          <span className="sonda-burbuja hidden lg:block right-[9px] [animation-delay:-7s]" />
          {/* Marcador: lo que se ve de la página */}
          <span className="sonda-marcador absolute right-[8px] w-[9px] rounded-full" />
        </div>

        {/* Lectura en vivo junto al marcador */}
        <span aria-hidden className="sonda-lectura absolute right-6 -translate-y-1/2 whitespace-nowrap text-[10px] lg:right-8 lg:text-[11px] font-medium text-[#7dd3fc]">
          <span ref={reading}>0 m</span>
        </span>

        {/* Capítulos en su profundidad */}
        <nav aria-label="Capítulos de la página">
          <ol>
            {chapters.map((c) => {
              const on = c.id === active;
              const at = marks[c.id] ?? 0;
              return (
                <li key={c.id} className="pointer-events-auto absolute right-[8px] -translate-y-1/2" style={{ top: `${at * 100}%` }}>
                  <a
                    href={c.id === "inicio" ? "#top" : `#${c.id}`}
                    aria-current={on ? "location" : undefined}
                    className="group relative flex items-center py-1"
                  >
                    <span className="pointer-events-none absolute right-5 whitespace-nowrap rounded-full bg-black/85 px-2.5 py-1 text-[11px] text-mist opacity-0 ring-1 ring-white/10 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                      {c.label} <span className="text-white/45">· {Math.round((at * BOTTOM) / 10) * 10} m</span>
                    </span>
                    <span
                      aria-hidden
                      className={`block h-[9px] w-[9px] rounded-full ring-2 ring-black transition ${on ? "bg-[#2dd4bf]" : "bg-white/40 group-hover:bg-white"}`}
                    />
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </>
  );
}
