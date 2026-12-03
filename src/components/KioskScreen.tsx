"use client";

import { useEffect, useRef, useState } from "react";

/**
 * El kiosko Xayac a tres cuartos con su video real en la pantalla.
 * La pantalla del modelo es un hueco transparente: detrás va el video,
 * deformado en perspectiva, y el marco del kiosko lo recorta.
 * Solo reproduce mientras se ve; con "reducir movimiento" queda fijo en el logo.
 */

/** Lleva el video (1920×1080) al hueco de la pantalla en la imagen (1100×1359); medido con OpenCV */
const SCREEN = "matrix3d(0.315927,-0.00337689,0,7.64989e-05,0.0145603,0.421324,0,2.42853e-05,0,0,1,0,398.047,301.69,0,1)";

export function KioskScreen({ className = "", alt = "Kiosko checador Xayac con cámara, pantalla y lector RFID" }: { className?: string; alt?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / 1100));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = box.current;
    const v = video.current;
    if (!el || !v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.preload = "auto";
      v.addEventListener("loadeddata", () => (v.currentTime = 6), { once: true });
      v.load();
      return;
    }
    // Se reproduce solo si el kiosko está en pantalla y visible (no en una escena oculta)
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && e.intersectionRatio > 0) {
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
    <div ref={box} className={`relative aspect-[1100/1359] ${className}`}>
      <div aria-hidden className="pointer-events-none absolute left-0 top-0 h-[1359px] w-[1100px] origin-top-left" style={{ transform: `scale(${scale})` }}>
        <div className="absolute left-0 top-0 h-[1080px] w-[1920px] origin-top-left bg-black" style={{ transform: SCREEN }}>
          <video ref={video} src="/assets/xayac/reconocimiento.mp4" muted loop playsInline preload="none" className="h-full w-full object-cover" />
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/assets/xayac/kiosko.webp" alt={alt} className="relative h-full w-full object-contain drop-shadow-[0_40px_80px_rgba(225,29,46,0.25)]" />
    </div>
  );
}
