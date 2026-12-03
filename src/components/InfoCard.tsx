"use client";

import Image from "next/image";
import { useRef } from "react";

/**
 * Tarjeta alta con botón "+" que abre el detalle en una ventana modal,
 * como "Descubre el iPhone" en apple.com: el resumen primero, el detalle a pedido.
 */
export function InfoCard({
  label,
  title,
  image,
  art,
  details,
}: {
  label: string;
  title: string;
  image: string;
  /** Ilustración en lugar de foto */
  art?: React.ReactNode;
  details: { lead: string; body: string }[];
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <li className="w-[78vw] shrink-0 snap-start sm:w-[340px]">
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="group relative flex h-[500px] w-full flex-col overflow-hidden rounded-[28px] bg-card p-8 text-left sm:h-[540px]"
        aria-haspopup="dialog"
      >
        {art ?? <Image src={image} alt="" fill sizes="(min-width: 640px) 340px, 78vw" className="object-cover transition duration-700 group-hover:scale-[1.04]" />}
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/20 to-black/40" />
        <span className="relative label text-mist/80">{label}</span>
        <span className="relative mt-2 text-[26px] font-semibold leading-[1.15] tracking-[-0.02em]">{title}</span>
        <span className="relative mt-auto flex h-9 w-9 items-center justify-center self-end rounded-full bg-white/90 text-xl leading-none text-black transition group-hover:scale-110">
          +
        </span>
        <span className="sr-only">Ver más sobre {label}</span>
      </button>

      <dialog
        ref={dialog}
        data-lenis-prevent=""
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
        className="m-auto max-h-[85vh] w-[min(92vw,720px)] overflow-y-auto rounded-[28px] bg-[#16171b] p-0 text-mist backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        <div className="p-8 sm:p-12">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="label text-sky">{label}</p>
              <h3 className="mt-2 text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-tight tracking-[-0.02em]">{title}</h3>
            </div>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label="Cerrar"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-xl transition hover:bg-white/20"
            >
              ×
            </button>
          </div>
          <div className="mt-8 space-y-4">
            {details.map((d) => (
              <p key={d.lead} className="rounded-2xl bg-white/[0.04] p-6 text-[17px] leading-relaxed text-haze">
                <strong className="font-semibold text-mist">{d.lead}</strong> {d.body}
              </p>
            ))}
          </div>
        </div>
      </dialog>
    </li>
  );
}
