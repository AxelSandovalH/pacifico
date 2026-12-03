"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Xayac en una sola vista a tres cuartos (cuadro 43 del giro del sitio de Xayac).
 * La pantalla del modelo es un hueco transparente: detrás va el video real del
 * checador, deformado en perspectiva, y el marco del kiosko lo recorta.
 */

/** Lleva el video (1920×1080) al hueco de la pantalla en la imagen (1100×1359); medido con OpenCV */
const SCREEN = "matrix3d(0.315927,-0.00337689,0,7.64989e-05,0.0145603,0.421324,0,2.42853e-05,0,0,1,0,398.047,301.69,0,1)";

const points = [
  { k: "Huella, RFID y cámara", t: "Cada entrada, verificada." },
  { k: "App con geolocalización", t: "Sabe quién llegó y dónde." },
];

export function XayacKiosk() {
  const root = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [scale, setScale] = useState(0);

  // El video se dibuja al tamaño de la imagen original y se escala al tamaño real
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / 1100));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Solo reproduce en pantalla; con "reducir movimiento" queda fijo en el logo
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
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          v.preload = "auto";
          v.play().catch(() => {});
        } else v.pause();
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={root} className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-y-1/2 rounded-full bg-[#e11d2e]/25 blur-[120px] md:left-[62%]"
      />
      <div className="wrap relative grid items-center gap-12 md:grid-cols-2 md:gap-8">
        <div>
          <p className="label text-[#ff4d5e]" data-fade>Xayac · Asistencia y nómina</p>
          <h2 id="xayac-t" className="display t-section mt-3" data-fade>
            El checador que sí sabe dónde estás.
          </h2>
          <ul className="mt-8 space-y-5" data-fade>
            {points.map((p) => (
              <li key={p.k}>
                <p className="text-sm font-semibold text-[#ff4d5e]">{p.k}</p>
                <p className="t-sub mt-1 text-mist/85">{p.t}</p>
              </li>
            ))}
          </ul>
          <a
            href="https://www.xayac.com"
            target="_blank"
            rel="noreferrer noopener"
            className="mt-8 inline-block rounded-full bg-[#d1132a] px-5 py-2.5 text-[15px] font-medium text-white transition hover:bg-[#e11d2e]"
            data-fade
          >
            Conocer Xayac
          </a>
        </div>
        <div ref={box} className="relative mx-auto aspect-[1100/1359] w-[min(100%,300px)] sm:w-[min(100%,420px)] md:w-[min(100%,500px)]" data-fade>
          <div aria-hidden className="pointer-events-none absolute left-0 top-0 h-[1359px] w-[1100px] origin-top-left" style={{ transform: `scale(${scale})` }}>
            <div className="absolute left-0 top-0 h-[1080px] w-[1920px] origin-top-left bg-black" style={{ transform: SCREEN }}>
              <video ref={video} src="/assets/xayac/reconocimiento.mp4" muted loop playsInline preload="none" className="h-full w-full object-cover" />
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/xayac/kiosko.webp"
            alt="Kiosko checador Xayac con cámara, pantalla y lector RFID"
            className="relative h-full w-full object-contain drop-shadow-[0_40px_80px_rgba(225,29,46,0.25)]"
          />
        </div>
      </div>
    </div>
  );
}
