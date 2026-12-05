import { caseStudy } from "@/content/site";
import { Section, SectionHead } from "@/components/ui/Section";

/** Caso real: las cifras salen del repositorio de Papillon ERP */
export function CaseStudy() {
  return (
    <Section id="caso" labelledBy="caso-t">
      <SectionHead id="caso-t" label="Caso real" title={caseStudy.title} aside="Cifras tomadas del repositorio del proyecto." />
      <ul className="wrap mt-14 grid gap-10 sm:grid-cols-3 sm:gap-6 md:mt-16">
        {caseStudy.stats.map((s) => (
          <li key={s.text} className="border-l border-white/15 pl-6" data-fade>
            <p className="display text-[52px] leading-none tabular-nums sm:text-[56px] lg:text-[72px]" data-count={s.value} data-suffix={s.suffix}>
              {s.value.toLocaleString("en-US")}
              {s.suffix}
            </p>
            <p className="mt-4 max-w-[26ch] text-[15px] leading-relaxed text-haze sm:text-[17px]">{s.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
