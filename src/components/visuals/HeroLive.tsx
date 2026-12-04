"use client";

import { useEffect, useState } from "react";

/**
 * Vida del hero: avisos de operaciones que van ocurriendo en nuestros productos,
 * como notificaciones. Son ejemplos de lo que hace cada producto, no datos de clientes.
 * En pantallas anchas flotan alrededor del titular; en las demás, uno a la vez
 * debajo de los botones.
 */

type Ev = { p: string; c: string; t: string; d: string };

const QT = { p: "QuickTurno", c: "#a78bfa" };
const FN = { p: "FleetNautic", c: "#2dd4bf" };
const XY = { p: "Xayac", c: "#ff4d5e" };
const TR = { p: "Tractio", c: "#5b93ff" };
const PR = { p: "Procura", c: "#f59e0b" };

// Cada esquina alterna entre dos avisos
const slots: Ev[][] = [
  [
    { ...QT, t: "Cita agendada por WhatsApp", d: "Mañana, 13:30" },
    { ...PR, t: "Factura CFDI conciliada", d: "Orden de compra cerrada" },
  ],
  [
    { ...XY, t: "Entrada registrada", d: "Huella verificada · 7:58" },
    { ...TR, t: "Ticket de diésel leído", d: "Gasto ligado a su viaje" },
  ],
  [
    { ...FN, t: "Salida confirmada", d: "Yate y tripulación asignados" },
    { ...QT, t: "Recordatorio enviado", d: "El cliente confirmó su cita" },
  ],
  [
    { ...TR, t: "Viaje cerrado", d: "Utilidad calculada" },
    { ...FN, t: "Pago recibido", d: "Registrado en MXN y USD" },
  ],
];

const all = [0, 1].flatMap((k) => slots.map((s) => s[k]));

// Posiciones respecto a la pantalla completa del hero (debajo del encabezado)
const place = [
  "left-0 top-[20%]",
  "left-[3%] bottom-[16%]",
  "right-0 top-[26%]",
  "right-[2%] bottom-[10%]",
];

function Card({ ev, wide }: { ev: Ev; wide?: boolean }) {
  return (
    <div className={`live-in flex items-center gap-3 rounded-2xl bg-white/[0.06] text-left ring-1 ring-white/10 backdrop-blur-xl ${wide ? "w-[250px] px-4 py-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)]" : "px-3.5 py-2"}`}>
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="live-ping absolute inset-0 rounded-full" style={{ background: ev.c }} />
        <span className="relative h-2 w-2 rounded-full" style={{ background: ev.c }} />
      </span>
      <span className="min-w-0">
        <span className="flex items-baseline justify-between gap-3 text-[11px] font-semibold" style={{ color: ev.c }}>
          {ev.p}
          {wide ? <span className="font-normal text-white/40">ahora</span> : null}
        </span>
        <span className="block truncate text-[13.5px] font-medium text-white">{ev.t}</span>
        {wide ? <span className="block truncate text-[12px] text-white/55">{ev.d}</span> : null}
      </span>
    </div>
  );
}

export function HeroLive() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => setTick((v) => v + 1), 1600);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      {/* Pantallas anchas: una esquina cambia cada 1.6 s, así siempre hay algo pasando */}
      <div aria-hidden className="pointer-events-none absolute inset-x-[var(--gutter)] inset-y-0 hidden xl:block 2xl:inset-x-[calc(var(--gutter)*2)]">
        {slots.map((evs, i) => {
          const round = Math.floor((tick + (4 - i)) / 4);
          return (
            <div key={i} className={`live-float absolute ${place[i]}`} style={{ animationDelay: `${-i * 1.7}s` }}>
              <div className="hero-fade" style={{ animationDelay: `${1.1 + i * 0.25}s` }}>
                <Card key={round} ev={evs[round % evs.length]} wide />
              </div>
            </div>
          );
        })}
      </div>

      {/* Pantallas medianas y celular: uno a la vez */}
      <div aria-hidden className="hero-fade mt-10 flex justify-center xl:hidden" style={{ animationDelay: "1s" }}>
        <Card key={Math.floor(tick / 2)} ev={all[Math.floor(tick / 2) % all.length]} />
      </div>
    </>
  );
}
