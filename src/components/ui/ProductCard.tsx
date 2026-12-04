"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import type { CardVisual, ProductCardData } from "@/content/site";
import { KioskScreen } from "@/components/visuals/KioskScreen";
import { PhoneChat } from "@/components/visuals/PhoneChat";
import { useFocusRow, type FocusMode } from "@/hooks/useFocusRow";

/**
 * Tarjeta de producto: la imagen llena la tarjeta y el nombre va abajo sobre un
 * degradado; al pasar el mouse la imagen se acerca y aparece una píldora.
 * Debajo, una fila con el número y la categoría, y lo que resuelve.
 */

const hoverZoom = "transition-transform duration-[1.6s] ease-out group-hover:scale-[1.04]";

export function Visual({ visual }: { visual: CardVisual }) {
  switch (visual.type) {
    case "photo":
      return (
        <Image
          src={visual.src}
          alt={visual.alt}
          fill
          quality={90}
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 320px, 80vw"
          className={`object-cover ${hoverZoom}`}
          style={visual.position ? { objectPosition: visual.position } : undefined}
        />
      );
    case "logo":
      return (
        <span className="absolute inset-0" style={{ background: `radial-gradient(70% 55% at 50% 40%, ${visual.tint} 0%, transparent 70%)` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={visual.src} alt="" className={`absolute inset-x-0 top-[22%] mx-auto h-[30%] w-[30%] object-contain ${hoverZoom}`} />
        </span>
      );
    case "phone":
      return <PhoneChat />;
    case "kiosk":
      return (
        <span className="absolute inset-x-0 top-6 flex justify-center">
          <KioskScreen className="w-[72%] transition-transform duration-[1.6s] ease-out group-hover:scale-[1.03]" />
        </span>
      );
  }
}

export function ProductCard({ product, number }: { product: ProductCardData; number: number }) {
  const { name, href, external, line, kind, does, visual, glow } = product;
  return (
    <>
      <div
        className="focus-shot group relative isolate aspect-[4/5] overflow-hidden rounded-[22px] bg-card"
        style={glow ? { backgroundImage: `radial-gradient(80% 60% at 50% 35%, ${glow} 0%, transparent 70%)` } : undefined}
      >
        <Visual visual={visual} />
        <span aria-hidden className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
        <a
          href={href}
          aria-label={external ? `Visitar el sitio de ${name}` : `Conocer ${name}`}
          {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
          className="absolute inset-0 z-20 rounded-[22px]"
        />
        <span className="pointer-events-none absolute inset-x-6 bottom-6 z-20">
          <span className="display block text-[28px] leading-[1.05] text-white">{name}</span>
          <span className="mt-1.5 block text-[15px] leading-snug text-white/75">{line}</span>
        </span>
        <span
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-white px-7 py-3 text-[14px] font-medium text-black opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        >
          {external ? "Visitar sitio ↗" : "Conocer"}
        </span>
      </div>
      <div className="mt-4 flex items-stretch">
        <div className="flex w-[84px] shrink-0 flex-col items-center justify-center text-center">
          <span className="display text-[40px] leading-none tabular-nums">{String(number).padStart(2, "0")}</span>
          <span className="mt-1.5 text-[12px] text-haze">{kind}</span>
        </div>
        <ul className="flex min-w-0 flex-1 flex-col justify-center gap-0.5 border-l border-white/15 py-1 pl-5 text-[13px] font-medium uppercase leading-snug tracking-wide text-mist/85">
          {does.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </div>
    </>
  );
}

const columns = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" } as const;

/**
 * Estilo de cada tarjeta según su distancia a la activa (d = k - activa).
 * Escritorio: la activa crece y las demás se achican, se apagan y giran hacia ella,
 * un poco más cuanto más lejos; las de en medio se apartan con translateX para no
 * taparse. La activa de una orilla se corre hacia dentro para no salirse de la cuadrícula.
 * Riel: solo escala y opacidad, sin giro.
 */
function focusStyle(mode: FocusMode, active: number | null, k: number, n: number): CSSProperties {
  if (active === null || mode === "off") return {};
  const d = k - active;
  if (mode === "rail") return { "--s": d ? 0.94 : 1, "--o": d ? 0.7 : 1 } as CSSProperties;
  if (d === 0) {
    const tx = active === 0 && n > 1 ? "4%" : active === n - 1 && n > 1 ? "-4%" : "0%";
    return { "--s": 1.08, "--o": 1, "--tx": tx, "--ry": "0deg", zIndex: 3 } as CSSProperties;
  }
  const far = Math.abs(d) - 1;
  // Las de las orillas van un poco hacia dentro: con la perspectiva no rebasan la cuadrícula
  const edge = k === 0 || k === n - 1;
  return {
    "--s": 0.92,
    "--o": 0.6,
    "--tx": `${Math.sign(d) * (edge ? -1 : 3)}%`,
    "--ry": `${-Math.sign(d) * (8 + far * 2)}deg`,
    zIndex: 1,
  } as CSSProperties;
}

/**
 * Fila de tarjetas: cuadrícula en escritorio, riel deslizable en pantallas chicas.
 * Va fuera de `.wrap`: el riel usa todo el ancho y la cuadrícula se alinea sola.
 * `start` es el número de la primera tarjeta, para seguir la cuenta entre grupos.
 * El efecto de foco va en un div interior: el `li` conserva la entrada de Motion
 * ([data-fade], con su escalonado entre hermanos) y los dos transform no se pisan.
 */
export function ProductGrid({ items, label, start = 1 }: { items: ProductCardData[]; label: string; start?: number }) {
  const cols = items.length === 3 ? 3 : 4;
  const { list, mode, active, handlers, item } = useFocusRow(items.length);
  return (
    <ul
      ref={list}
      aria-label={label}
      data-nobuild
      {...handlers}
      className={`carousel focus-row mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 md:mt-16 lg:mx-auto lg:grid lg:max-w-[calc(1200px+var(--gutter)*2)] lg:overflow-visible lg:!px-[var(--gutter)] lg:pb-0 ${columns[cols]}`}
    >
      {items.map((p, k) => (
        <li
          key={p.name}
          data-fade
          data-active={active === k || undefined}
          {...item(k)}
          style={focusStyle(mode, active, k, items.length)}
          className="w-[80vw] shrink-0 snap-start sm:w-[320px] lg:w-auto"
        >
          <div className="focus-card">
            <ProductCard product={p} number={start + k} />
          </div>
        </li>
      ))}
    </ul>
  );
}
