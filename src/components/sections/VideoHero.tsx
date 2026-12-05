import type { Side } from "@/content/sides";
import { Split } from "@/components/ui/Split";
import { HeroBackdrop, type Backdrop } from "@/components/visuals/HeroBackdrop";

/**
 * Portada de Studio y Products sobre video marino: rótulo, titular en grotesca
 * ensanchada, texto corto y dos acciones; abajo, un pie fino con notas y la
 * salida a la siguiente sección.
 * Centrada, el titular queda entre los animales; a la izquierda, el animal
 * ocupa el otro lado.
 */
export function VideoHero({ side, backdrop }: { side: Side; backdrop: Backdrop }) {
  const center = side.align === "center";
  const at = center ? "items-center text-center" : "items-center text-center lg:items-start lg:text-left";
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[100svh] w-full flex-col overflow-x-clip px-[var(--gutter)] pb-6 pt-28"
      aria-labelledby="hero-t"
    >
      <HeroBackdrop kind={backdrop} />

      <div data-hero-out className={`my-auto flex flex-col py-10 ${at} ${center ? "" : "lg:max-w-[46rem]"}`}>
        <p
          className="hero-fade flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.22em] text-white/60"
          style={{ animationDelay: "0.05s" }}
        >
          <span aria-hidden className="h-px w-8 bg-white/35" />
          {side.label}
          {center ? <span aria-hidden className="h-px w-8 bg-white/35" /> : null}
        </p>

        <h1
          id="hero-t"
          className={`t-cover mt-7 text-white [text-wrap:balance] ${
            center ? "text-[clamp(2.4rem,6.6vw,7.5rem)]" : "max-w-[18ch] text-[clamp(1.9rem,3.4vw,3.6rem)] leading-[1.12]"
          }`}
        >
          <Split parts={[side.title]} heroIndexStart={0} />
        </h1>

        <p
          className={`hero-fade mt-8 text-[16px] leading-[1.6] text-white/65 sm:text-[18px] ${center ? "max-w-[34rem]" : "max-w-[30rem]"}`}
          style={{ animationDelay: "0.45s" }}
        >
          {side.sub}
        </p>

        <div className="hero-fade mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4" style={{ animationDelay: "0.6s" }}>
          <a
            href={side.primary.href}
            {...(side.primary.href.startsWith("http") ? { target: "_blank", rel: "noreferrer noopener" } : {})}
            className="rounded-full bg-white px-6 py-3 text-[15px] font-medium text-black transition hover:bg-white/85"
          >
            {side.primary.label}
          </a>
          <a
            href={side.secondary.href}
            className="group inline-flex items-center gap-2 text-[15px] text-white/75 transition hover:text-white"
          >
            {side.secondary.label}
            <span aria-hidden className="transition group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </div>

      {/* Pie del hero: notas y la salida a la siguiente sección */}
      <div
        className="hero-fade grid grid-cols-2 items-end gap-4 border-t border-white/10 pt-5 text-[11px] uppercase tracking-[0.18em] text-white/45 sm:grid-cols-3"
        style={{ animationDelay: "0.8s" }}
      >
        <span>{side.notes[0]}</span>
        <span className="hidden text-center sm:block">{side.notes[1]}</span>
        <a href={side.next.href} className="justify-self-end text-white/70 transition hover:text-white">
          {side.next.label} ↓
        </a>
      </div>
    </section>
  );
}
