"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { KioskScreen } from "./KioskScreen";

/**
 * Hero en dos columnas: el titular y la lista de productos a la izquierda,
 * el producto activo a la derecha. Ningún texto va encima de las imágenes.
 * Los productos avanzan solos; la barra de cada uno marca el tiempo.
 */

type Scene = { name: string; line: string; accent: string; render: (on: boolean) => React.ReactNode };

const photo = "kenburns object-cover";

/** QuickTurno: un teléfono con la conversación de WhatsApp escribiéndose */
function Phone({ on }: { on: boolean }) {
  const msgs: { me?: boolean; t: string }[] = [
    { t: "¿Tienen espacio mañana para un corte?" },
    { me: true, t: "¡Hola! Tengo 11:00, 13:30 y 17:00. ¿Cuál te acomoda?" },
    { t: "La de 13:30" },
    { me: true, t: "Listo, quedó agendada para mañana a las 13:30. ✓" },
  ];
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(60%_60%_at_50%_70%,#5b21b6_0%,#1e0b45_50%,#07050d_100%)]">
      <div className="flex aspect-[9/17] w-[min(62%,300px)] flex-col overflow-hidden rounded-[36px] bg-[#0b141a] p-1.5 shadow-[0_30px_80px_rgba(0,0,0,0.6)] ring-1 ring-white/15">
        <div className="flex items-center gap-2.5 rounded-t-[30px] bg-[#1f2c34] px-4 pb-3 pt-5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#7c3aed] text-[13px] font-semibold text-white">B</span>
          <span className="leading-tight">
            <span className="block text-[13px] font-semibold text-white">Barbería Central</span>
            <span className="block text-[11px] text-[#8ee6c4]">en línea</span>
          </span>
        </div>
        {/* Se vuelve a montar cada vez que la escena entra, así la conversación se escribe de nuevo */}
        <div key={String(on)} className="flex flex-1 flex-col justify-end gap-2 px-3 pb-4 text-[12px] leading-snug sm:text-[13px]" aria-hidden>
          {msgs.map((m, k) => (
            <p
              key={k}
              className={`msg-in max-w-[85%] rounded-2xl px-3 py-2 ${m.me ? "ml-auto rounded-tr-md bg-[#005c4b] text-white" : "rounded-tl-md bg-[#202c33] text-white/90"}`}
              style={{ animationDelay: on ? `${0.3 + k * 0.9}s` : "0s" }}
            >
              {m.t}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

const scenes: Scene[] = [
  {
    name: "FleetNautic",
    line: "Reservas, flota y tripulación bajo control.",
    accent: "#2dd4bf",
    render: () => <Image src="/assets/nautica/pesca-yate.jpg" alt="Yate de pesca deportiva navegando cerca de la costa" fill sizes="(min-width: 1024px) 50vw, 100vw" className={photo} priority />,
  },
  {
    name: "QuickTurno",
    line: "Tu WhatsApp contesta y agenda solo.",
    accent: "#a78bfa",
    render: (on) => <Phone on={on} />,
  },
  {
    name: "Xayac",
    line: "El checador que sí sabe dónde estás.",
    accent: "#ff4d5e",
    render: () => (
      <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(55%_55%_at_50%_60%,rgba(225,29,46,0.45)_0%,#160608_55%,#000_100%)]">
        <KioskScreen className="w-[min(64%,380px)]" />
      </div>
    ),
  },
  {
    name: "Tractio",
    line: "La utilidad real de cada viaje.",
    accent: "#5b93ff",
    render: () => <Image src="/assets/tractio/tractocamion.jpg" alt="Tractocamión en carretera" fill sizes="(min-width: 1024px) 50vw, 100vw" className={photo} />,
  },
];

const DURATION = 6000;

export function HeroShowcase({ children }: { children: React.ReactNode }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const elapsed = useRef(0);

  // Reloj propio: avanza con requestAnimationFrame, se detiene en pausa y pasa al siguiente al llegar a 100 %
  useEffect(() => {
    if (paused) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      elapsed.current += Math.min(100, now - last);
      last = now;
      if (elapsed.current >= DURATION) {
        elapsed.current = 0;
        setI((v) => (v + 1) % scenes.length);
      }
      setProgress(elapsed.current / DURATION);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused]);

  const go = (k: number) => {
    elapsed.current = 0;
    setProgress(0);
    setI(k);
  };

  return (
    <div className="wrap grid items-center gap-x-14 gap-y-10 lg:min-h-[calc(100svh-136px)] lg:grid-cols-[1fr_1.05fr]">
      <div className="text-center lg:col-start-1 lg:row-start-1 lg:self-end lg:text-left">{children}</div>

      {/* Escenario: solo imagen, sin texto encima */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-card ring-1 ring-white/10 sm:aspect-[16/11] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:aspect-auto lg:h-[min(calc(100svh-136px),720px)]">
        {scenes.map((s, k) => (
          <div
            key={s.name}
            aria-hidden={k !== i}
            data-on={k === i ? "" : undefined}
            className={`absolute inset-0 transition-opacity duration-[900ms] ease-out ${k === i ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            {s.render(k === i)}
          </div>
        ))}
      </div>

      {/* Lista de productos: en escritorio con su descripción; en celular, pestañas compactas */}
      <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
        <div role="tablist" aria-label="Productos" className="grid grid-cols-4 gap-3 lg:grid-cols-1 lg:gap-0">
          {scenes.map((s, k) => (
            <button
              key={s.name}
              role="tab"
              aria-selected={k === i}
              onClick={() => go(k)}
              className="group text-left lg:border-t lg:border-white/10 lg:py-3.5"
            >
              <span className="block h-[3px] overflow-hidden rounded-full bg-white/15 lg:hidden">
                <span className="block h-full origin-left rounded-full" style={{ background: s.accent, transform: `scaleX(${k === i ? progress : 0})` }} />
              </span>
              <span className="mt-2.5 flex items-baseline gap-3 lg:mt-0">
                <span className={`text-[13px] font-semibold transition sm:text-[15px] ${k === i ? "" : "text-haze group-hover:text-mist"}`} style={k === i ? { color: s.accent } : undefined}>
                  {s.name}
                </span>
                <span className={`hidden text-[15px] transition lg:inline ${k === i ? "text-mist" : "text-haze/70 group-hover:text-haze"}`}>{s.line}</span>
              </span>
              <span className="mt-3 hidden h-[2px] overflow-hidden rounded-full bg-white/10 lg:block">
                <span className="block h-full origin-left rounded-full" style={{ background: s.accent, transform: `scaleX(${k === i ? progress : 0})` }} />
              </span>
            </button>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between gap-4 lg:mt-2">
          <p className="text-[15px] text-mist lg:hidden">{scenes[i].line}</p>
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            aria-label={paused ? "Reanudar" : "Pausar"}
            className="ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-mist transition hover:bg-white/20"
          >
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
              {paused ? <path d="M4 2.5v11l9.5-5.5z" /> : <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" />}
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
