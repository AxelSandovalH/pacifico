import type { ReactNode } from "react";
import { BotonAgenda } from "@/components/ui/Agenda";

const externalProps = { target: "_blank", rel: "noreferrer noopener" } as const;

/** Enlace de texto con flecha: "Agenda una demostración ›" */
export function TextLink({ href, children, color, external }: { href: string; children: ReactNode; color?: string; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? externalProps : {})}
      className="group -my-2.5 inline-flex items-center gap-1 whitespace-nowrap py-2.5 text-[15px] text-sky hover:underline hover:underline-offset-4"
      style={color ? { color } : undefined}
    >
      {children}
      <span aria-hidden className="transition group-hover:translate-x-0.5">
        ›
      </span>
    </a>
  );
}

/** Botón en forma de píldora. Sin color usa el azul de acción de la casa. */
export function PillLink({
  href,
  children,
  color,
  external,
  size = "md",
}: {
  href: string;
  children: ReactNode;
  color?: string;
  external?: boolean;
  size?: "md" | "lg";
}) {
  return (
    <a href={href} {...(external ? externalProps : {})} className={pillClass(size, color)} style={color ? { background: color } : undefined}>
      {children}
    </a>
  );
}

function pillClass(size: "md" | "lg", color?: string) {
  const pad = size === "lg" ? "px-7 py-3.5 text-[17px]" : "px-5 py-2.5 text-[15px]";
  return `inline-block whitespace-nowrap rounded-full font-medium text-white transition hover:brightness-110 ${pad} ${color ? "" : "bg-action"}`;
}

/** Píldora que abre la agenda de llamadas dentro del sitio */
export function PillAgenda({ children, size = "md" }: { children: ReactNode; size?: "md" | "lg" }) {
  return <BotonAgenda className={pillClass(size)}>{children}</BotonAgenda>;
}

/** Par de acciones de un capítulo de producto: su sitio y la demostración */
export function ProductActions({ site, color, linkColor, interes }: { site: string; color: string; linkColor: string; interes?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <PillLink href={site} color={color} external>
        Más información
      </PillLink>
      <BotonAgenda
        className="group -my-2.5 inline-flex items-center gap-1 whitespace-nowrap py-2.5 text-[15px] text-sky hover:underline hover:underline-offset-4"
        style={{ color: linkColor }}
        interes={interes}
      >
        Agenda una demostración
        <span aria-hidden className="transition group-hover:translate-x-0.5">
          ›
        </span>
      </BotonAgenda>
    </div>
  );
}
