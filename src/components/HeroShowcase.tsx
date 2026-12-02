"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/**
 * Escaparate del hero: nuestros productos reales rotan solos cada pocos
 * segundos; las pestañas de abajo muestran el avance y permiten elegir.
 */

type Scene = { name: string; line: string; accent: string; render: React.ReactNode };

const scenes: Scene[] = [
  {
    name: "FleetNautic",
    line: "Reservas y flota, en la pantalla de la operación.",
    accent: "#14b8a6",
    render: (
      <Image
        src="/assets/fleetnautic/erp-calendario.jpg"
        alt="Calendario operativo de FleetNautic en la pantalla de una operadora"
        fill
        sizes="(min-width: 1280px) 1200px, 100vw"
        className="object-cover"
        priority
      />
    ),
  },
  {
    name: "QuickTurno",
    line: "Tu WhatsApp contesta y agenda solo.",
    accent: "#7c3aed",
    render: (
      <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(70%_80%_at_50%_100%,#4c1d95_0%,#1a0b3a_45%,#07050d_100%)]">
        <div className="w-[min(78%,360px)] space-y-2.5 text-[13px] leading-snug sm:text-[15px]" aria-hidden>
          <p className="max-w-[80%] rounded-2xl rounded-tl-md bg-white/10 px-3.5 py-2.5 text-white/90 backdrop-blur">
            ¿Tienen espacio mañana para un corte?
          </p>
          <p className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-[#005c4b] px-3.5 py-2.5 text-white">
            ¡Hola! Tengo 11:00, 13:30 y 17:00. ¿Cuál te acomoda?
          </p>
          <p className="max-w-[60%] rounded-2xl rounded-tl-md bg-white/10 px-3.5 py-2.5 text-white/90 backdrop-blur">La de 13:30</p>
          <p className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-[#005c4b] px-3.5 py-2.5 text-white">
            Listo, quedó agendada. ✓
          </p>
        </div>
      </div>
    ),
  },
  {
    name: "Xayac",
    line: "El checador que sí sabe dónde estás.",
    accent: "#e11d2e",
    render: (
      <div className="absolute inset-0 bg-[radial-gradient(50%_70%_at_50%_60%,rgba(225,29,46,0.35)_0%,#0a0405_60%,#000_100%)]">
        <Image
          src="/assets/xayac/checador-penumbra.webp"
          alt="Kiosko checador Xayac"
          fill
          sizes="(min-width: 1280px) 600px, 60vw"
          className="object-contain py-6 sm:py-10"
        />
      </div>
    ),
  },
  {
    name: "Tractio",
    line: "La utilidad real de cada viaje.",
    accent: "#3d8bff",
    render: (
      <Image
        src="/assets/p-camion.jpg"
        alt="Tractocamión en carretera al anochecer"
        fill
        sizes="(min-width: 1280px) 1200px, 100vw"
        className="object-cover"
      />
    ),
  },
];

const DURATION = 5000;

export function HeroShowcase() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((v) => (v + 1) % scenes.length), DURATION);
    return () => clearTimeout(t);
  }, [i, paused]);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-card ring-1 ring-white/10 sm:aspect-[16/9]">
        {scenes.map((s, k) => (
          <div
            key={s.name}
            aria-hidden={k !== i}
            className={`absolute inset-0 transition-[opacity,transform] duration-[900ms] ease-out ${
              k === i ? "scale-100 opacity-100" : "pointer-events-none scale-[1.03] opacity-0"
            }`}
          >
            {s.render}
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-left sm:p-10">
              <p className="text-sm font-semibold" style={{ color: s.accent }}>
                {s.name}
              </p>
              <p className="mt-1 text-[clamp(1.4rem,3vw,2.25rem)] font-semibold leading-tight tracking-[-0.02em] text-white">{s.line}</p>
            </div>
          </div>
        ))}
      </div>

      <div role="tablist" aria-label="Productos" className="mt-5 grid grid-cols-4 gap-2 sm:gap-4">
        {scenes.map((s, k) => (
          <button
            key={s.name}
            role="tab"
            aria-selected={k === i}
            onClick={() => setI(k)}
            className="group text-left"
          >
            <span className="block h-[3px] overflow-hidden rounded-full bg-white/15">
              <span
                key={`${k}-${i}-${paused}`}
                className={`block h-full origin-left rounded-full ${k === i && !paused ? "tab-progress" : ""}`}
                style={{ background: s.accent, transform: k === i ? undefined : "scaleX(0)", animationDuration: `${DURATION}ms` }}
              />
            </span>
            <span className={`mt-3 block text-[13px] font-medium transition sm:text-[15px] ${k === i ? "text-mist" : "text-haze group-hover:text-mist"}`}>
              {s.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
