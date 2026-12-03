"use client";

import { useRef } from "react";

/**
 * Tarjeta alta con botón "+" que abre el detalle en una ventana modal,
 * como "Descubre el iPhone" en apple.com: el resumen primero, el detalle a pedido.
 */
export function InfoCard({
  label,
  title,
  art,
  details,
}: {
  label: string;
  title: string;
  /** Ilustración de la etapa */
  art: React.ReactNode;
  details: { lead: string; body: string }[];
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <div className="h-full">
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="group relative flex h-[460px] w-full flex-col overflow-hidden rounded-[28px] bg-card p-8 text-left sm:h-[480px] md:h-[min(480px,calc(100svh-300px))] md:min-h-[420px]"
        aria-haspopup="dialog"
      >
        {art}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-transparent" />
        <span className="relative label text-mist/80">{label}</span>
        <span className="t-card relative mt-2">{title}</span>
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
              <h3 className="t-card mt-2">{title}</h3>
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
              <p key={d.lead} className="rounded-[20px] bg-white/[0.04] p-6 text-[17px] leading-relaxed text-haze">
                <strong className="font-semibold text-mist">{d.lead}</strong> {d.body}
              </p>
            ))}
          </div>
        </div>
      </dialog>
    </div>
  );
}
