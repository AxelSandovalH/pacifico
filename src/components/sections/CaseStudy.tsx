import Image from "next/image";
import { caseStudy } from "@/content/site";
import { Section, SectionHead } from "@/components/ui/Section";

/** Caso real: lo que Papillon Yachts opera en el sistema que construimos */
export function CaseStudy() {
  const dominio = new URL(caseStudy.site).hostname.replace(/^www\./, "");
  return (
    <Section id="caso" labelledBy="caso-t">
      <SectionHead
        id="caso-t"
        label="Caso real"
        title={caseStudy.title}
        aside={caseStudy.lead}
        action={
          <a
            href={caseStudy.site}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 text-[15px] font-medium text-sky transition hover:text-mist hover:underline"
          >
            Visitar {dominio}
            <span aria-hidden>↗</span>
          </a>
        }
      />

      <div className="wrap mt-14 grid gap-5 md:mt-16 lg:grid-cols-[1.3fr_1fr]">
        <div className="relative isolate bg-black h-[360px] overflow-hidden rounded-[28px] ring-1 ring-white/[0.08] sm:h-[460px]" data-fade>
          <Image
            src={caseStudy.photos.flota.src}
            alt={caseStudy.photos.flota.alt}
            fill
            quality={90}
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <p className="absolute bottom-6 left-6 right-6 text-[13px] text-mist/80 sm:text-[15px]">{caseStudy.photos.flota.caption}</p>
        </div>

        <div className="relative isolate flex flex-col justify-between overflow-hidden rounded-[28px] bg-card p-8 ring-1 ring-white/[0.08] sm:p-10" data-fade>
          <div>
            <p className="label text-sky">Hecho para producción</p>
            <p className="display mt-4 text-[64px] leading-[0.95] sm:text-[80px]">{caseStudy.stat.value}</p>
            <p className="mt-2 text-[15px] text-haze sm:text-[17px]">{caseStudy.stat.label}</p>
          </div>
          <p className="mt-8 text-[13px] text-haze">Papillon Yachts · Los Cabos, México</p>
        </div>
      </div>

      <ul className="wrap mt-10 grid gap-10 sm:grid-cols-3 sm:gap-6 md:mt-12">
        {caseStudy.areas.map((a, i) => (
          <li key={a.label} className="border-l border-white/15 pl-6" data-fade>
            <p className="text-[12px] font-medium uppercase tracking-wide text-haze">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="display mt-3 text-[28px] leading-[1.05] sm:text-[32px] lg:text-[40px]">{a.label}</h3>
            <p className="mt-3 max-w-[28ch] text-[15px] leading-relaxed text-haze">{a.text}</p>
          </li>
        ))}
      </ul>

      <div className="wrap mt-10 md:mt-12">
        <div className="relative isolate bg-black h-[320px] overflow-hidden rounded-[28px] ring-1 ring-white/[0.08] sm:h-[420px]" data-fade>
          <Image
            src={caseStudy.photos.operacion.src}
            alt={caseStudy.photos.operacion.alt}
            fill
            quality={90}
            sizes="100vw"
            className="object-cover"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          <p className="absolute bottom-6 left-6 right-6 max-w-xl text-[14px] leading-relaxed text-mist/85 sm:text-[16px]">
            {caseStudy.photos.operacion.caption}
          </p>
        </div>
      </div>
    </Section>
  );
}
