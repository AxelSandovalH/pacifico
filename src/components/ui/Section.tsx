import type { ReactNode } from "react";

/**
 * Bloque de página: una línea fina arriba (se traza con el scroll) y mucho aire.
 * Todas las secciones después del hero usan este mismo ritmo.
 */
export function Section({
  id,
  labelledBy,
  children,
  line = true,
  className = "",
}: {
  id?: string;
  labelledBy: string;
  children: ReactNode;
  /** Línea divisoria arriba de la sección */
  line?: boolean;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`scroll-mt-14 ${className}`}>
      {line ? (
        <div aria-hidden className="wrap">
          <span data-line className="block h-px bg-white/[0.1]" />
        </div>
      ) : null}
      <div className="py-24 md:py-32">{children}</div>
    </section>
  );
}

/**
 * Encabezado de sección: etiqueta pequeña con "/", titular grande a la
 * izquierda y un párrafo corto (o una acción) a la derecha, alineado abajo.
 */
export function SectionHead({
  id,
  label,
  title,
  aside,
  action,
  color,
}: {
  /** id del titular, para aria-labelledby de la sección */
  id: string;
  label: string;
  title: ReactNode;
  aside?: ReactNode;
  action?: ReactNode;
  /** Color de la etiqueta (el de la marca del producto) */
  color?: string;
}) {
  return (
    <div className="wrap flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-16">
      <div className="max-w-3xl">
        <p className="label label-slash text-haze" style={color ? { color } : undefined}>
          {label}
        </p>
        <h2 id={id} className="display t-section mt-4 [text-wrap:balance]" data-fade>
          {title}
        </h2>
      </div>
      {aside || action ? (
        <div className="max-w-sm shrink-0 md:pb-1.5">
          {aside ? <p className="text-[15px] leading-relaxed text-haze sm:text-[17px]">{aside}</p> : null}
          {action ? <div className={aside ? "mt-5" : ""}>{action}</div> : null}
        </div>
      ) : null}
    </div>
  );
}
