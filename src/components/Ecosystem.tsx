"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * "Todo se conecta": acordeón al estilo "Siempre bien acompañado" de Apple.
 * Cada punto abre su explicación y cambia la imagen de la derecha.
 */

const items = [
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
    image: "/assets/checador-pack-kiosko.jpg",
    alt: "Kiosko checador Xayac en una oficina",
  },
  {
    title: "Cada compra, conciliada con el SAT y el banco.",
    body: "Procura liga la requisición, la orden, la factura CFDI y el pago. Tu contador recibe todo listo.",
    tags: ["Procura", "SAT", "Bancos"],
    image: "/assets/p-almacen.jpg",
    alt: "Encargado de almacén aprobando una orden",
  },
  {
    title: "Cada viaje, con su utilidad real.",
    body: "Tractio junta checklists, diésel leído por OCR, casetas y facturas XML para decirte cuánto dejó cada viaje.",
    tags: ["Tractio", "Facturas XML"],
    image: "/assets/p-camion.jpg",
    alt: "Tractocamión en carretera al anochecer",
  },
];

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
                    <Image src={it.image} alt={it.alt} fill sizes="100vw" className="object-cover" />
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="relative hidden aspect-[4/3] overflow-hidden rounded-[28px] bg-card lg:block">
        {items.map((it, i) => (
          <Image
            key={it.title}
            src={it.image}
            alt={i === open ? it.alt : ""}
            fill
            sizes="640px"
            className={`object-cover transition duration-700 ${i === open ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}
          />
        ))}
      </div>
    </div>
  );
}
