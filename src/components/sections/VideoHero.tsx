import type { Side } from "@/content/sides";
import { Split } from "@/components/ui/Split";
import { BotonAgenda } from "@/components/ui/Agenda";
import { HeroBackdrop, type Backdrop } from "@/components/visuals/HeroBackdrop";

/**
 * Portada de Studio y Products, como un cartel de cine: el animal marino ocupa
 * la pantalla y el texto es lo mínimo, rótulo, titular y dos acciones. Sin
 * párrafos: el resto lo cuenta la página. Studio va al centro; Products, abajo
 * a la izquierda.
 */
export function VideoHero({ side, backdrop }: { side: Side; backdrop: Backdrop }) {
  // Studio va centrado, con las medusas nadando alrededor; Products, abajo a la izquierda
  const center = backdrop === "medusas";
  return (
    <section
      id="inicio"
      className={`relative isolate flex min-h-[100svh] w-full flex-col overflow-x-clip px-[var(--gutter)] pt-28 ${
        center ? "items-center justify-center pb-20 text-center" : "justify-end pb-14 sm:pb-20"
      }`}
      aria-labelledby="hero-t"
    >
      <HeroBackdrop kind={backdrop} />

      <div data-hero-out className="max-w-[58rem]">
        <p
          className={`hero-fade flex items-center gap-3 text-[11px] ${center ? "justify-center" : ""} font-medium uppercase tracking-[0.24em] text-white/60 sm:text-[12px]`}
          style={{ animationDelay: "0.05s" }}
        >
          <span aria-hidden className="h-px w-8 bg-white/35" />
          {side.label}
          {center && <span aria-hidden className="h-px w-8 bg-white/35" />}
        </p>

        <h1 id="hero-t" className={`t-cover mt-5 text-white ${center ? "mx-auto" : ""} [text-wrap:balance] ${side.big ? "t-cover-xl" : "t-cover-md"}`}>
          <Split parts={[side.title]} heroIndexStart={0} />
        </h1>

        <div className={`hero-fade mt-9 flex flex-wrap items-center gap-x-8 ${center ? "justify-center" : ""} gap-y-4`} style={{ animationDelay: "0.6s" }}>
          <BotonAgenda className="rounded-full bg-white px-6 py-3 text-[15px] font-medium text-black transition hover:bg-white/85">
            {side.primary.label}
          </BotonAgenda>
          <a href={side.secondary.href} className="group inline-flex items-center gap-2 text-[15px] text-white/75 transition hover:text-white">
            {side.secondary.label}
            <span aria-hidden className="transition group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
