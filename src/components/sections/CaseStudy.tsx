import { caseStudy } from "@/content/site";
import { Section, SectionHead } from "@/components/ui/Section";

/** Caso real: lo que Papillon Yachts opera en el sistema que construimos */
export function CaseStudy() {
  return (
    <Section id="caso" labelledBy="caso-t">
      <SectionHead id="caso-t" label="Caso real" title={caseStudy.title} aside="Lo que Papillon Yachts opera hoy en el sistema." />
      <ul className="wrap mt-14 grid gap-10 sm:grid-cols-3 sm:gap-6 md:mt-16">
        {caseStudy.areas.map((a, i) => (
          <li key={a.label} className="border-l border-white/15 pl-6" data-fade>
            <p className="text-[12px] font-medium uppercase tracking-wide text-haze">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="display mt-3 text-[28px] leading-[1.05] sm:text-[32px] lg:text-[40px]">{a.label}</h3>
            <p className="mt-4 max-w-[30ch] text-[15px] leading-relaxed text-haze sm:text-[17px]">{a.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
