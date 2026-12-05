import type { ReactNode } from "react";
import { Split, type Part } from "@/components/ui/Split";
import { PillLink, TextLink } from "@/components/ui/Links";
import { HeroLive } from "@/components/visuals/HeroLive";

/**
 * Pantalla completa de entrada: promesa, acciones y avisos de operación en vivo.
 * Ocupa todo el viewport, de orilla a orilla: los avisos se reparten por toda la
 * pantalla (no dentro del contenedor de 1200px) y el titular escala con el ancho.
 * Studio y Products usan el mismo hero con sus propios textos y acciones.
 */
export function Hero({
  label,
  title,
  sub,
  primary,
  secondary,
  next,
}: {
  label: ReactNode;
  title: Part[];
  sub: ReactNode;
  primary: { href: string; label: string };
  secondary: { href: string; label: string };
  /** Sección a la que lleva la flecha de abajo */
  next: { href: string; label: string };
}) {
  return (
    <section id="inicio" className="relative isolate flex min-h-[100svh] w-full items-center overflow-x-clip pb-20 pt-28" aria-labelledby="hero-t">
      <div aria-hidden className="aurora absolute inset-0 -z-10 overflow-hidden opacity-70">
        <span className="left-[18%] top-[-8%] h-[32vw] w-[32vw] bg-[#0457ea]/40" />
        <span className="left-[48%] top-[4%] h-[28vw] w-[28vw] bg-[#7c3aed]/30 [animation-delay:-6s]" />
        <span className="left-[62%] top-[-12%] h-[24vw] w-[24vw] bg-[#14b8a6]/25 [animation-delay:-12s]" />
        <span className="left-[30%] top-[18%] h-[20vw] w-[20vw] bg-[#e11d2e]/20 [animation-delay:-3s]" />
      </div>
      <div className="w-full px-[var(--gutter)] text-center">
        <HeroLive />
        <div data-hero-out className="relative xl:py-16">
          <p className="hero-fade label text-haze" style={{ animationDelay: "0.05s" }}>
            {label}
          </p>
          <h1 id="hero-t" className="display t-hero mx-auto mt-4 max-w-[16ch] [text-wrap:balance]">
            <Split parts={title} heroIndexStart={0} />
          </h1>
          <p className="hero-fade t-sub mx-auto mt-6 max-w-[38rem] text-haze" style={{ animationDelay: "0.45s" }}>
            {sub}
          </p>
          <div className="hero-fade mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4" style={{ animationDelay: "0.6s" }}>
            <PillLink href={primary.href} size="lg" external={primary.href.startsWith("http")}>
              {primary.label}
            </PillLink>
            <TextLink href={secondary.href}>{secondary.label}</TextLink>
          </div>
        </div>
      </div>
      <a
        href={next.href}
        aria-label={next.label}
        className="cue absolute bottom-6 left-1/2 -ml-4 hidden h-8 w-8 items-center justify-center rounded-full text-mist/70 ring-1 ring-white/15 md:flex"
      >
        ↓
      </a>
    </section>
  );
}
