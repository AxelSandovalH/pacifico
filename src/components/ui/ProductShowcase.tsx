"use client";

import { useEffect, useRef, useState } from "react";
import type { ProductCardData } from "@/content/site";
import { Visual } from "@/components/ui/ProductCard";

/**
 * Vitrina de productos: uno grande a la izquierda que va rotando y los otros tres,
 * pequeños, a la derecha (en celular, debajo). La rotación la marca la barra de
 * avance del grande: cuando termina su animación pasa al siguiente. Se pausa con
 * el mouse o el foco dentro de la vitrina y cuando no está en pantalla.
 * Elegir uno de los pequeños lo pasa al frente.
 */

/** Segundos que se queda cada producto al frente */
const STAY = 6;

/** Las fotos llenan la tarjeta; el teléfono y el kiosko van en una caja 4/5 al centro */
function Stage({ product }: { product: ProductCardData }) {
  const fill = product.visual.type === "photo" || product.visual.type === "logo";
  return fill ? (
    <Visual visual={product.visual} />
  ) : (
    <span className="absolute inset-y-0 left-1/2 aspect-[4/5] -translate-x-1/2">
      <Visual visual={product.visual} />
    </span>
  );
}

/** Miniatura: la tarjeta completa dibujada a 280×350 y reducida, para que se vea igual */
function Thumb({ product }: { product: ProductCardData }) {
  const { visual, glow } = product;
  return (
    <span className="relative block aspect-[4/5] w-[84px] shrink-0 overflow-hidden rounded-xl bg-card sm:w-[104px]">
      <span
        className="absolute left-0 top-0 h-[350px] w-[280px] origin-top-left scale-[0.3] sm:scale-[0.3715]"
        style={glow ? { backgroundImage: `radial-gradient(80% 60% at 50% 35%, ${glow} 0%, transparent 70%)` } : undefined}
      >
        <Visual visual={visual} />
      </span>
    </span>
  );
}

export function ProductShowcase({ items, label }: { items: ProductCardData[]; label: string }) {
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const n = items.length;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const paused = hold || !visible;
  const rest = Array.from({ length: n - 1 }, (_, i) => (active + 1 + i) % n);
  const current = items[active];

  return (
    <div
      ref={root}
      role="region"
      aria-roledescription="carrusel"
      aria-label={label}
      data-nobuild
      onPointerEnter={() => setHold(true)}
      onPointerLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHold(false);
      }}
      className="wrap mt-14 grid gap-5 md:mt-16 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]"
    >
      {/* Grande: las tarjetas van apiladas y se cruzan con un fundido */}
      <div data-fade className="group relative isolate aspect-[4/5] overflow-hidden rounded-[26px] bg-card sm:aspect-[5/4] lg:aspect-auto lg:h-[clamp(460px,64svh,620px)]">
        {items.map((p, k) => (
          <div
            key={p.name}
            aria-hidden={k !== active}
            inert={k !== active}
            className={`showcase-slide absolute inset-0 ${k === active ? "is-on" : ""}`}
            style={p.glow ? { backgroundImage: `radial-gradient(70% 60% at 50% 35%, ${p.glow} 0%, transparent 70%)` } : undefined}
          >
            <Stage product={p} />
            <span aria-hidden className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
            <a
              href={p.href}
              aria-label={p.external ? `Visitar el sitio de ${p.name}` : `Conocer ${p.name}`}
              {...(p.external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
              className="absolute inset-0 z-20 rounded-[26px]"
            />
            <span className="pointer-events-none absolute inset-x-6 bottom-8 z-20 flex items-end justify-between gap-6 sm:inset-x-9 sm:bottom-10">
              <span className="min-w-0">
                <span className="text-[12px] font-medium uppercase tracking-wide text-white/60">
                  {String(k + 1).padStart(2, "0")} · {p.kind}
                </span>
                <span className="display mt-2 block text-[34px] leading-[1.02] text-white sm:text-[48px]">{p.name}</span>
                <span className="mt-2 block text-[15px] leading-snug text-white/75 sm:text-[17px]">{p.line}</span>
              </span>
              <span className="hidden shrink-0 flex-col items-end gap-1 text-right text-[12px] font-medium uppercase leading-snug tracking-wide text-white/70 md:flex">
                {p.does.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </span>
            </span>
          </div>
        ))}
        <span
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-white px-7 py-3 text-[14px] font-medium text-black opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        >
          {current.external ? "Visitar sitio ↗" : "Conocer"}
        </span>
        {/* Avance: al terminar, pasa al siguiente */}
        <span aria-hidden className="pointer-events-none absolute inset-x-6 bottom-4 z-30 h-px overflow-hidden bg-white/15 sm:inset-x-9 sm:bottom-5">
          <span
            key={active}
            className="showcase-bar block h-full origin-left bg-white/70"
            style={{ animationDuration: `${STAY}s`, animationPlayState: paused ? "paused" : "running" }}
            onAnimationEnd={() => setActive((a) => (a + 1) % n)}
          />
        </span>
      </div>

      {/* Pequeños: los que siguen, en orden */}
      <ul data-fade aria-label="Siguientes productos" className="grid gap-5 lg:grid-rows-3">
        {rest.map((k, i) => {
          const p = items[k];
          return (
            <li key={`${active}-${p.name}`} className="showcase-next" style={{ animationDelay: `${i * 70}ms` }}>
              <button
                type="button"
                onClick={() => setActive(k)}
                aria-label={`Mostrar ${p.name}`}
                className="group flex h-full w-full items-center gap-5 rounded-[22px] bg-white/[0.035] p-3 pr-5 text-left ring-1 ring-white/[0.08] transition-colors duration-500 hover:bg-white/[0.06] hover:ring-white/20 focus-visible:outline-none focus-visible:ring-white/40"
              >
                <Thumb product={p} />
                <span className="min-w-0 flex-1">
                  <span className="text-[12px] font-medium uppercase tracking-wide text-haze">
                    {String(k + 1).padStart(2, "0")} · {p.kind}
                  </span>
                  <span className="display mt-1 block text-[24px] leading-[1.05] text-white">{p.name}</span>
                  <span className="mt-1 block text-[14px] leading-snug text-white/65">{p.line}</span>
                </span>
                <span aria-hidden className="text-[18px] text-white/40 transition-transform duration-500 group-hover:translate-x-1 group-hover:text-white/80">
                  →
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
