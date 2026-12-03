"use client";

import { useEffect, useRef, useState } from "react";

/**
 * El kiosko Xayac gira con el scroll (secuencia de cuadros copiada del sitio de Xayac),
 * como en las presentaciones de producto de Apple.
 */

const FRAMES = Array.from({ length: 49 }, (_, i) => `/assets/xayac/giro/${String(i * 4).padStart(3, "0")}.webp`);

const lines = [
  { k: "Huella, RFID y cámara", t: "Cada entrada, verificada." },
  { k: "App con geolocalización", t: "Sabe quién llegó y dónde." },
  { k: "Registro de jornada", t: "Horas por empleado, siempre al día." },
];

export function XayacSpin() {
  const root = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Precarga los cuadros cuando la sección se acerca
    let loaded = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !loaded) {
          loaded = true;
          FRAMES.forEach((src) => {
            const i = new Image();
            i.src = src;
          });
        }
      },
      { rootMargin: "800px" },
    );
    io.observe(el);

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const total = r.height - window.innerHeight;
        const p = Math.min(1, Math.max(0, -r.top / total));
        const f = Math.round(p * (FRAMES.length - 1));
        if (img.current && img.current.dataset.f !== String(f)) {
          img.current.src = FRAMES[f];
          img.current.dataset.f = String(f);
        }
        setStep(Math.min(lines.length - 1, Math.floor(p * lines.length)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={root} className="relative motion-safe:h-[260vh]">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden pt-14">
        <div
          aria-hidden
          className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e11d2e]/25 blur-[120px]"
        />
        <div className="wrap relative grid items-center gap-4 md:grid-cols-[1fr_1fr] md:gap-8">
          <div>
            <p className="label text-[#ff4d5e]">Xayac · Asistencia y nómina</p>
            <h3 className="display mt-3 text-[clamp(2rem,5vw,4.75rem)]">El checador que sí sabe dónde estás.</h3>
            <div className="relative mt-5 h-20 md:mt-8 md:h-24">
              {lines.map((l, i) => (
                <div
                  key={l.k}
                  className={`absolute inset-0 transition duration-500 ${i === step ? "opacity-100" : "translate-y-3 opacity-0"}`}
                  aria-hidden={i !== step}
                >
                  <p className="text-sm font-semibold text-[#ff4d5e]">{l.k}</p>
                  <p className="t-sub mt-1 text-mist/85">{l.t}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-6">
              <a
                href="https://www.xayac.com"
                target="_blank"
                rel="noreferrer noopener"
                className="rounded-full bg-[#d1132a] px-5 py-2.5 text-[15px] font-medium text-white transition hover:bg-[#e11d2e]"
              >
                Conocer Xayac
              </a>
              <span className="flex gap-1.5" aria-hidden>
                {lines.map((l, i) => (
                  <span key={l.k} className={`h-1.5 rounded-full transition-all duration-500 ${i === step ? "w-8 bg-[#e11d2e]" : "w-1.5 bg-white/25"}`} />
                ))}
              </span>
            </div>
          </div>
          <div className="relative mx-auto aspect-[2200/2718] h-[40svh] md:h-[72svh] md:max-h-[700px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={img}
              src={FRAMES[0]}
              alt="Kiosko checador Xayac"
              className="h-full w-full object-contain drop-shadow-[0_40px_80px_rgba(225,29,46,0.25)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
