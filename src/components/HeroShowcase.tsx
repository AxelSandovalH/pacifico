"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Escaparate del hero: nuestros productos rotan solos. La barra de la pestaña
 * activa marca el tiempo y, al llenarse, pasa a la siguiente. El botón de pausa
 * la detiene (pasar el mouse encima ya no la pausa).
 */

type Scene = {
  name: string;
  line: string;
  accent: string;
  render: React.ReactNode;
};

const scenes: Scene[] = [
  {
    name: "FleetNautic",
    line: "Reservas, flota y tripulación bajo control.",
    accent: "#14b8a6",
    render: (
      <Image
        src="/assets/nautica/pesca-yate.jpg"
        alt="Yate de pesca deportiva navegando cerca de la costa"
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
      <div className="absolute inset-0 flex items-start justify-center bg-[radial-gradient(70%_80%_at_50%_100%,#4c1d95_0%,#1a0b3a_45%,#07050d_100%)] pt-6 sm:items-center sm:pt-0">
        {/* En móvil el chat ocupa la mitad de arriba para no chocar con el texto de abajo */}
        <div
          className="w-[88%] space-y-2 text-left text-[13px] leading-snug sm:w-[min(78%,360px)] sm:space-y-2.5 sm:text-[15px]"
          aria-hidden
        >
          <p className="max-w-[80%] rounded-2xl rounded-tl-md bg-white/10 px-3.5 py-2.5 text-white/90 backdrop-blur">
            ¿Tienen espacio mañana para un corte?
          </p>
          <p className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-[#005c4b] px-3.5 py-2.5 text-white">
            ¡Hola! Tengo 11:00, 13:30 y 17:00. ¿Cuál te acomoda?
          </p>
          <p className="max-w-[60%] rounded-2xl rounded-tl-md bg-white/10 px-3.5 py-2.5 text-white/90 backdrop-blur">
            La de 13:30
          </p>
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
    accent: "#ff4d5e",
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
    accent: "#5b93ff",
    render: (
      <Image
        src="/assets/tractio/tractocamion.jpg"
        alt="Tractocamión en carretera"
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
  const next = () => setI((v) => (v + 1) % scenes.length);

  return (
    <div>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-card ring-1 ring-white/10 sm:aspect-auto sm:h-[min(56vh,580px)]">
        {scenes.map((s, k) => (
          <div
            key={s.name}
            aria-hidden={k !== i}
            className={`absolute inset-0 transition-[opacity,transform] duration-[900ms] ease-out ${
              k === i
                ? "scale-100 opacity-100"
                : "pointer-events-none scale-[1.03] opacity-0"
            }`}
          >
            {s.render}
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-left sm:p-10">
              <p className="text-sm font-semibold" style={{ color: s.accent }}>
                {s.name}
              </p>
              <p className="t-card mt-1 text-white">{s.line}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-start gap-3 sm:gap-5">
        <div
          role="tablist"
          aria-label="Productos"
          className="grid flex-1 grid-cols-4 gap-2 sm:gap-4"
        >
          {scenes.map((s, k) => (
            <button
              key={s.name}
              role="tab"
              aria-selected={k === i}
              onClick={() => setI(k)}
              aria-label={s.name}
              className="group py-2 text-left"
            >
              <span className="block h-[3px] overflow-hidden rounded-full bg-white/15">
                <span
                  key={`${k}-${i}`}
                  className={`block h-full origin-left rounded-full ${k === i ? "tab-progress" : ""}`}
                  onAnimationEnd={k === i ? next : undefined}
                  style={{
                    background: s.accent,
                    transform: k === i ? undefined : "scaleX(0)",
                    animationDuration: `${DURATION}ms`,
                    animationPlayState: paused ? "paused" : "running",
                  }}
                />
              </span>
              <span
                className={`mt-3 hidden text-[15px] font-medium transition sm:block ${k === i ? "text-mist" : "text-haze group-hover:text-mist"}`}
              >
                {s.name}
              </span>
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-label={paused ? "Reanudar" : "Pausar"}
          className="-mt-1.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-mist transition hover:bg-white/20"
        >
          <svg
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5"
            fill="currentColor"
            aria-hidden
          >
            {paused ? (
              <path d="M4 2.5v11l9.5-5.5z" />
            ) : (
              <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" />
            )}
          </svg>
        </button>
      </div>
    </div>
  );
}
