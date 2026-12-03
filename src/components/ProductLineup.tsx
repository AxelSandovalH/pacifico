"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { KioskScreen } from "./KioskScreen";
import { useHScroll } from "./useHScroll";

/**
 * La familia de productos, a la vista de una sola vez (como la foto de línea de Apple).
 * Cada tarjeta tiene la misma estructura: nombre y una línea arriba, sobre fondo
 * liso; su imagen abajo, sin texto encima. Cada una lleva a su capítulo.
 * Suben una tras otra con el scroll y, en escritorio, la fila se queda fija y avanza de lado con
 * el scroll. Un reflector recorre los productos (solo, o siguiendo el scroll) y,
 * con el mouse, la tarjeta se inclina y la luz sigue al cursor.
 */

type Item = { name: string; href: string; line: string; accent: string; glow: string; visual: React.ReactNode };

/** Foto que se funde con el fondo de la tarjeta, sin un corte duro */
function Photo({ src, alt, position = "center" }: { src: string; alt: string; position?: string }) {
  return (
    <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_28%)]">
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 300px, 72vw" className="drift object-cover" style={{ objectPosition: position }} />
    </div>
  );
}

/** QuickTurno: el teléfono asoma desde abajo y la conversación se vuelve a escribir */
function Phone() {
  const root = useRef<HTMLDivElement>(null);
  const [round, setRound] = useState(0);
  const msgs: { me?: boolean; t: string }[] = [
    { t: "¿Tienen espacio mañana?" },
    { me: true, t: "Tengo 11:00 y 13:30. ¿Cuál te acomoda?" },
    { t: "La de 13:30" },
    { me: true, t: "Listo, quedó agendada. ✓" },
  ];

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let t = 0;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(t);
      if (e.isIntersecting) t = window.setInterval(() => setRound((r) => r + 1), 7000);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(t);
    };
  }, []);

  return (
    <div ref={root} className="absolute inset-x-0 bottom-0 top-2 flex justify-center">
      <div className="flex h-[118%] w-[78%] flex-col overflow-hidden rounded-[30px] bg-[#0b141a] p-1.5 shadow-[0_30px_60px_rgba(0,0,0,0.6)] ring-1 ring-white/15 transition duration-700 group-hover:-translate-y-2 group-data-[on]:-translate-y-2">
        <div className="flex items-center gap-2 rounded-t-[24px] bg-[#1f2c34] px-3 pb-2.5 pt-4">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#7c3aed] text-[11px] font-semibold text-white">B</span>
          <span className="leading-tight">
            <span className="block text-[11px] font-semibold text-white">Barbería Central</span>
            <span className="block text-[10px] text-[#8ee6c4]">en línea</span>
          </span>
        </div>
        <div key={round} className="flex flex-col gap-1.5 px-2.5 pt-3 text-[11px] leading-snug" aria-hidden>
          {msgs.map((m, k) => (
            <p
              key={k}
              className={`msg-in max-w-[88%] rounded-xl px-2.5 py-1.5 ${m.me ? "ml-auto rounded-tr-sm bg-[#005c4b] text-white" : "rounded-tl-sm bg-[#202c33] text-white/90"}`}
              style={{ animationDelay: `${0.4 + k * 0.8}s` }}
            >
              {m.t}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

const items: Item[] = [
  {
    name: "FleetNautic",
    href: "#fleetnautic",
    line: "Reservas, flota y tripulación bajo control.",
    accent: "#2dd4bf",
    glow: "rgba(45,212,191,0.18)",
    visual: <Photo src="/assets/nautica/pesca-yate.jpg" alt="Yate de pesca deportiva navegando cerca de la costa" position="62% 50%" />,
  },
  {
    name: "QuickTurno",
    href: "#quickturno",
    line: "Tu WhatsApp contesta y agenda solo.",
    accent: "#a78bfa",
    glow: "rgba(124,58,237,0.35)",
    visual: <Phone />,
  },
  {
    name: "Xayac",
    href: "#xayac",
    line: "El checador que sí sabe dónde estás.",
    accent: "#ff4d5e",
    glow: "rgba(225,29,46,0.35)",
    visual: (
      <div className="absolute inset-0 flex items-end justify-center pb-2">
        <KioskScreen className="w-[74%] transition duration-700 group-hover:-translate-y-2 group-data-[on]:-translate-y-2" />
      </div>
    ),
  },
  {
    name: "Tractio",
    href: "#tractio",
    line: "La utilidad real de cada viaje.",
    accent: "#5b93ff",
    glow: "rgba(4,87,234,0.25)",
    visual: <Photo src="/assets/tractio/tractocamion.jpg" alt="Tractocamión en carretera" position="40% 50%" />,
  },
];

/** Una tarjeta: se inclina hacia el cursor y una luz lo sigue */
function Tile({ it, k, on, onEnter }: { it: Item; k: number; on: boolean; onEnter: () => void }) {
  const ref = useRef<HTMLAnchorElement>(null);

  const move = (e: PointerEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
  };
  const leave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <li className="w-[72vw] max-w-[300px] shrink-0 snap-start md:w-[min(420px,calc((100svh-340px)*0.75))] md:max-w-none">
      <div className="[perspective:1000px]">
      <a
        ref={ref}
        href={it.href}
        onPointerEnter={onEnter}
        onPointerMove={move}
        onPointerLeave={leave}
        data-on={on ? "" : undefined}
        className="tile group relative flex aspect-[3/4] flex-col overflow-hidden rounded-[28px] bg-card ring-1 ring-white/[0.08]"
        style={{ backgroundImage: `radial-gradient(90% 60% at 50% 100%, ${it.glow} 0%, transparent 70%)`, ["--accent" as string]: it.accent }}
      >
        <span className="relative z-10 block p-6 pb-0 md:p-7 md:pb-0">
          <span className="flex items-center gap-2 text-[15px] font-semibold md:text-[17px]" style={{ color: it.accent }}>
            {it.name}
            <span aria-hidden className="tile-dot h-1.5 w-1.5 rounded-full" style={{ background: it.accent }} />
          </span>
          <span className="mt-1 block text-[17px] font-medium leading-snug text-mist md:text-[clamp(1.0625rem,2.4svh,1.375rem)]">{it.line}</span>
        </span>
        <span className="relative mt-4 block flex-1">{it.visual}</span>
        <span aria-hidden className="tile-light pointer-events-none absolute inset-0 z-20" />
        <span aria-hidden className="absolute bottom-4 right-4 z-30 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-mist opacity-0 backdrop-blur transition duration-300 group-hover:opacity-100">
          ›
        </span>
      </a>
      </div>
    </li>
  );
}

export function ProductLineup({ head }: { head: React.ReactNode }) {
  const { outer, track, pinned, runway, progress } = useHScroll();
  const [auto, setAuto] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const n = items.length;

  // Mientras la fila avanza con el scroll, el reflector sigue al producto al frente;
  // en celular sigue al deslizar; arriba del todo en escritorio pasa solo de uno a otro.
  const scrolling = !pinned || progress > 0.01;
  const on = hover ?? (scrolling ? Math.min(n - 1, Math.round(progress * (n - 1))) : auto);

  useEffect(() => {
    if (hover !== null || scrolling) return;
    const t = window.setInterval(() => setAuto((v) => (v + 1) % n), 3200);
    return () => clearInterval(t);
  }, [hover, scrolling, n]);

  return (
    <div ref={outer} className="relative" style={pinned ? { height: `calc(100svh + ${runway}px)` } : undefined}>
      <div className={pinned ? "sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-14" : ""}>
        {head}
        <ul
          ref={track}
          aria-label="Nuestros productos"
          data-nobuild
          data-stagger
          onPointerLeave={() => setHover(null)}
          className={`mt-8 flex gap-4 pb-2 pl-[max(1.5rem,calc((100vw-1200px)/2))] pr-6 pt-3 text-left md:gap-6 ${
            pinned ? "w-max will-change-transform" : "carousel snap-x snap-mandatory overflow-x-auto"
          }`}
        >
          {items.map((it, k) => (
            <Tile key={it.name} it={it} k={k} on={on === k} onEnter={() => setHover(k)} />
          ))}
        </ul>
        <div className="wrap mt-6 flex items-center gap-4" aria-hidden>
          <span className="w-24 text-sm font-medium" style={{ color: items[on].accent }}>
            {items[on].name}
          </span>
          <span className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/15">
            <span className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-white/70" style={{ transform: `scaleX(${Math.max(0.04, progress)})` }} />
          </span>
        </div>
      </div>
    </div>
  );
}
