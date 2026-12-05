import Image from "next/image";
import { reasons, services } from "@/content/site";
import { processSteps } from "@/content/process";
import { Section, SectionHead } from "@/components/ui/Section";

/** Cómo trabajamos: 3 pasos, cada uno con su foto real */
export function Process() {
  return (
    <Section id="proceso" labelledBy="proceso-t">
      <SectionHead
        id="proceso-t"
        label="Cómo trabajamos"
        title="De la primera llamada a producción."
        aside="No construimos prototipos para quedarse en una demo: construimos sistemas que tienen que funcionar cuando tu negocio está operando."
      />
      <ul className="wrap mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[15px] text-mist/80" aria-label="Lo que construimos">
        {services.map((s) => (
          <li key={s} className="flex items-center gap-2">
            <span aria-hidden className="h-1 w-1 rounded-full bg-sky" />
            {s}
          </li>
        ))}
      </ul>

      <ol className="wrap mt-14 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-8">
        {processSteps.map((p) => (
          <li key={p.n} data-fade>
            <p className="label text-haze">
              {p.n} <span aria-hidden>—</span> {p.label}
            </p>
            <h3 className="t-card mt-3">{p.title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-haze">{p.body}</p>
            <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-[20px] ring-1 ring-white/[0.08]">
              <Image src={p.photo.src} alt={p.photo.alt} fill sizes="(min-width: 768px) 33vw, 90vw" className="object-cover" />
            </div>
          </li>
        ))}
      </ol>

      <div className="wrap mt-20 grid gap-10 md:mt-24 md:grid-cols-3 md:gap-8">
        {reasons.map((r) => (
          <div key={r.title} className="relative pt-6" data-fade>
            <span aria-hidden data-line className="absolute inset-x-0 top-0 h-px bg-white/15" />
            <h3 className="t-card">{r.title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-haze">{r.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
