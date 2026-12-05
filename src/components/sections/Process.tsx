import { reasons, services } from "@/content/site";
import { processSteps } from "@/content/process";
import { SectionHead } from "@/components/ui/Section";
import { ProcessScroll } from "@/components/ui/ProcessScroll";
import { InfoCard } from "@/components/ui/InfoCard";

/**
 * Cómo trabajamos. No usa <Section>: en escritorio el bloque se queda fijo
 * a pantalla completa y necesita controlar su propio alto.
 */
export function Process() {
  return (
    <section id="proceso" aria-labelledby="proceso-t" className="scroll-mt-0">
      <div aria-hidden className="wrap">
        <span data-line className="block h-px bg-white/[0.1]" />
      </div>
      <div className="pb-24 pt-10 md:pb-32">
        <ProcessScroll
          head={
            <>
              <SectionHead
                id="proceso-t"
                label="Cómo trabajamos"
                title="De la primera llamada a producción."
                aside="No construimos prototipos para quedarse en una demo: construimos sistemas que tienen que funcionar cuando tu negocio está operando."
              />
              <ul className="wrap mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[15px] text-mist/80 md:[@media(max-height:800px)]:hidden" aria-label="Lo que construimos">
                {services.map((s) => (
                  <li key={s} className="flex items-center gap-2">
                    <span aria-hidden className="h-1 w-1 rounded-full bg-sky" />
                    {s}
                  </li>
                ))}
              </ul>
            </>
          }
        >
          {processSteps.map((p) => (
            <InfoCard key={p.label} label={p.label} title={p.title} art={p.art} details={p.details} />
          ))}
        </ProcessScroll>
        <div className="wrap mt-20 grid gap-10 md:mt-24 md:grid-cols-3 md:gap-8">
          {reasons.map((r) => (
            <div key={r.title} className="relative pt-6" data-fade>
              <span aria-hidden data-line className="absolute inset-x-0 top-0 h-px bg-white/15" />
              <h3 className="t-card">{r.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-haze">{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
