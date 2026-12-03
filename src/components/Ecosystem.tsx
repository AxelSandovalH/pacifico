"use client";

import Image from "next/image";
import { useState } from "react";
import { ProcuraArt, TractioArt } from "./Art";

/**
 * "Todo se conecta": acordeón al estilo "Siempre bien acompañado" de Apple.
 * Cada punto abre su explicación y cambia la imagen de la derecha.
 */

type Item = { title: string; body: string; tags: string[]; image?: string; art?: React.ReactNode; alt: string };

const items: Item[] = [
  {
    title: "Tus clientes reservan por WhatsApp.",
    body: "QuickTurno toma la reserva y cobra el anticipo; la salida aparece sola en el calendario de FleetNautic, con barco y tripulación asignados.",
    tags: ["QuickTurno", "FleetNautic"],
    image: "/assets/fleetnautic/erp-calendario.jpg",
    alt: "Calendario de salidas de FleetNautic en una pantalla",
  },
  {
    title: "La asistencia llega sola a la nómina.",
    body: "Xayac registra entradas con huella, tarjeta o celular. Las horas se convierten en nómina sin capturar nada a mano.",
    tags: ["Xayac", "Nómina"],
    image: "/assets/how-deploy.jpg",
    alt: "Kiosko checador Xayac instalado en la oficina de un cliente",
  },
  {
    title: "Cada compra, conciliada con el SAT y el banco.",
    body: "Procura liga la requisición, la orden, la factura CFDI y el pago. Tu contador recibe todo listo.",
    tags: ["Procura", "SAT", "Bancos"],
    art: <ProcuraArt />,
    alt: "Cadena de compra de Procura: requisición, orden, factura CFDI y pago",
  },
  {
    title: "Cada viaje, con su utilidad real.",
    body: "Tractio junta checklists, diésel leído por OCR, casetas y facturas XML para decirte cuánto dejó cada viaje.",
    tags: ["Tractio", "Facturas XML"],
    art: <TractioArt />,
    alt: "Ruta de un viaje en Tractio con su checklist, diésel y casetas",
  },
];

function Visual({ it, sizes, hidden }: { it: Item; sizes: string; hidden?: boolean }) {
  if (it.art) {
    return (
      <div role="img" aria-label={hidden ? undefined : it.alt} aria-hidden={hidden || undefined} className="absolute inset-0">
        {it.art}
      </div>
    );
  }
  return <Image src={it.image!} alt={hidden ? "" : it.alt} fill sizes={sizes} className="object-cover" />;
}

export function Ecosystem() {
  const [open, setOpen] = useState(0);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
      <ul className="divide-y divide-white/10 border-y border-white/10">
        {items.map((it, i) => {
          const active = i === open;
          return (
            <li key={it.title}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-expanded={active}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className={`text-[clamp(1.15rem,1.8vw,1.5rem)] font-semibold tracking-[-0.015em] transition ${active ? "text-mist" : "text-haze hover:text-mist"}`}>
                  {it.title}
                </span>
                <span
                  aria-hidden
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-lg transition duration-300 ${active ? "rotate-45" : ""}`}
                >
                  +
                </span>
              </button>
              <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${active ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="overflow-hidden">
                  <p className="pb-4 text-[17px] leading-relaxed text-haze">{it.body}</p>
                  <div className="flex flex-wrap gap-2 pb-6">
                    {it.tags.map((t) => (
                      <span key={t} className="rounded-full bg-white/[0.06] px-3 py-1 text-xs font-medium text-mist/80">
                        {t}
                      </span>
                    ))}
                  </div>
                  {/* En móvil la imagen va dentro del punto abierto */}
                  <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-2xl lg:hidden">
                    <Visual it={it} sizes="100vw" />
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="relative hidden aspect-[4/3] overflow-hidden rounded-[28px] bg-card lg:block">
        {items.map((it, i) => (
          <div
            key={it.title}
            className={`absolute inset-0 transition duration-700 ${i === open ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}
          >
            <Visual it={it} sizes="640px" hidden={i !== open} />
          </div>
        ))}
      </div>
    </div>
  );
}
