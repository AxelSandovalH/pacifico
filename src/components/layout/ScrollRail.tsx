"use client";

import { useEffect, useRef, useState } from "react";

/**
 * El recorrido de la página: una barra fina bajo el encabezado que avanza con el
 * scroll y, en pantallas anchas, un índice de capítulos a la derecha que marca
 * dónde vas y deja saltar a cualquiera.
 */

const chapters = [
  { id: "inicio", label: "Inicio" },
  { id: "productos", label: "Productos" },
  { id: "tu-caso", label: "Tu caso" },
  { id: "fleetnautic", label: "FleetNautic" },
  { id: "tractio", label: "Tractio" },
  { id: "quickturno", label: "QuickTurno" },
  { id: "xayac", label: "Xayac" },
  { id: "proceso", label: "Cómo trabajamos" },
  { id: "nosotros", label: "Nosotros" },
  { id: "contacto", label: "Contacto" },
];

export function ScrollRail() {
  const bar = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState("inicio");

  // Barra de avance: escribe una variable CSS, sin volver a renderizar
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.current?.style.setProperty("--p", String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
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
  }, []);

  return (
    <>
      <span aria-hidden className="pointer-events-none fixed inset-x-0 top-14 z-50 h-[2px]">
        <span ref={bar} className="scroll-progress block h-full bg-gradient-to-r from-[#5b93ff] via-[#2dd4bf] to-[#a78bfa]" />
      </span>
      <nav aria-label="Capítulos de la página" className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 min-[1440px]:block">
        <ol className="flex flex-col items-end gap-3">
          {chapters.map((c) => {
            const on = c.id === active;
            return (
              <li key={c.id}>
                <a
                  href={c.id === "inicio" ? "#top" : `#${c.id}`}
                  aria-current={on ? "location" : undefined}
                  className="group flex items-center gap-3 py-0.5"
                >
                  <span
                    className={`whitespace-nowrap text-[12px] font-medium transition duration-300 ${
                      on ? "text-mist opacity-100" : "translate-x-1 text-haze opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                  >
                    {c.label}
                  </span>
                  <span className={`block h-[2px] rounded-full transition-all duration-300 ${on ? "w-6 bg-sky" : "w-3 bg-white/25 group-hover:w-5 group-hover:bg-white/60"}`} />
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
