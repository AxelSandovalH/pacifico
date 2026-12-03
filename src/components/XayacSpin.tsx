"use client";

import { useEffect, useRef, useState } from "react";
import { SCREEN } from "./xayacScreen";

/**
 * El kiosko Xayac gira con el scroll (secuencia de cuadros copiada del sitio de Xayac),
 * como en las presentaciones de producto de Apple. La pantalla del modelo es un
 * hueco transparente: detrás va el video real de Xayac, deformado en perspectiva
 * para cada cuadro, y el marco del kiosko lo recorta.
 */

const FRAMES = Array.from({ length: 49 }, (_, i) => `/assets/xayac/giro/${String(i * 4).padStart(3, "0")}.webp`);

const lines = [
  { k: "Huella, RFID y cámara", t: "Cada entrada, verificada." },
  { k: "App con geolocalización", t: "Sabe quién llegó y dónde." },
];

export function XayacSpin() {
  const root = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [step, setStep] = useState(0);
  const [scale, setScale] = useState(0);

  // El video se dibuja a 1100 px de ancho (el de los cuadros) y se escala al tamaño real
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / 1100));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Solo reproduce cuando la sección está en pantalla; con "reducir movimiento" queda fijo en el logo
  useEffect(() => {
    const el = root.current;
    const v = video.current;
    if (!el || !v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.preload = "auto";
      v.addEventListener("loadeddata", () => (v.currentTime = 6), { once: true });
      v.load();
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (v.preload !== "auto") v.preload = "auto";
        v.play().catch(() => {});
      } else v.pause();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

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
          const m = SCREEN[f];
          if (screen.current) {
            screen.current.style.opacity = m ? "1" : "0";
            if (m) screen.current.style.transform = m;
          }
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
    <div ref={root} className="relative motion-safe:h-[170vh]">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden pt-14">
        <div
          aria-hidden
          className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e11d2e]/25 blur-[120px]"
        />
        <div className="wrap relative grid items-center gap-4 md:grid-cols-[1fr_1fr] md:gap-8">
          <div>
            <p className="label text-[#ff4d5e]">Xayac · Asistencia y nómina</p>
            <h3 className="display t-section mt-3">El checador que sí sabe dónde estás.</h3>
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
          <div ref={box} className="relative mx-auto aspect-[2200/2718] h-[40svh] md:h-[72svh] md:max-h-[700px]">
            <div aria-hidden className="pointer-events-none absolute left-0 top-0 h-[1359px] w-[1100px] origin-top-left" style={{ transform: `scale(${scale})` }}>
              <div ref={screen} className="absolute left-0 top-0 h-[1080px] w-[1920px] origin-top-left bg-black" style={{ transform: SCREEN[0] }}>
                <video
                  ref={video}
                  src="/assets/xayac/reconocimiento.mp4"
                  muted
                  loop
                  playsInline
                  preload="none"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={img}
              src={FRAMES[0]}
              alt="Kiosko checador Xayac"
              className="relative h-full w-full object-contain drop-shadow-[0_40px_80px_rgba(225,29,46,0.25)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
