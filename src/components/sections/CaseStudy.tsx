import Image from "next/image";
import { caseStudy } from "@/content/site";
import { Section } from "@/components/ui/Section";

/** Caso real: lo que Papillon Yachts opera en el sistema que construimos */
export function CaseStudy() {
  const resto = caseStudy.title.replace(/^Papillon Yachts\s*/, "");
  return (
    <Section id="caso" labelledBy="caso-t">
      {/* El titular va sobre la foto de la flota (en móvil, arriba de ella) */}
      <div className="wrap relative">
        <div className="mb-6 sm:pointer-events-none sm:absolute sm:inset-x-[calc(var(--gutter)+2rem)] sm:top-8 sm:z-10 sm:mb-0 lg:top-10">
          <h2
            id="caso-t"
            className="display text-[clamp(1.9rem,3vw,3rem)] leading-[1.05] tracking-tight [text-wrap:balance] sm:max-w-none sm:text-white sm:[text-shadow:0_2px_24px_rgba(0,0,0,0.35)]"
          >
            <Image
              src={caseStudy.logo}
              alt=""
              width={48}
              height={44}
              className="mr-[0.25em] inline-block h-[0.85em] w-auto -translate-y-[0.06em] align-baseline"
            />
            Papillon Yachts {resto}
          </h2>
        </div>
        <div className="relative isolate aspect-[1600/634] overflow-hidden rounded-[20px] bg-black ring-1 ring-white/[0.08] sm:rounded-[28px]" data-fade data-full>
          <Image
            src={caseStudy.photos.flota.src}
            alt={caseStudy.photos.flota.alt}
            fill
            quality={90}
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="object-cover"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          {/* Sombra suave solo detrás del titular, para que resalte sin oscurecer la foto */}
          <div
            aria-hidden
            className="absolute inset-0 hidden bg-[radial-gradient(ellipse_48%_30%_at_30%_19%,rgba(0,0,0,0.5),rgba(0,0,0,0.2)_55%,transparent_80%)] sm:block"
          />
          <p className="absolute bottom-3 left-4 right-4 text-[12px] text-mist/85 sm:bottom-6 sm:left-6 sm:right-6 sm:text-[15px]">{caseStudy.photos.flota.caption}</p>
        </div>
      </div>

      <div className="wrap mt-5 grid gap-5 lg:grid-cols-[1fr_1.15fr]">
        <div className="relative isolate flex flex-col justify-between gap-10 overflow-hidden rounded-[28px] bg-card p-8 ring-1 ring-white/[0.08] sm:p-10" data-fade>
          <div className="flex items-center gap-3">
            <Image src={caseStudy.logo} alt="" width={40} height={37} className="h-9 w-auto" />
            <span>
              <span className="block text-[17px] font-semibold tracking-tight text-mist">Papillon Yachts</span>
              <span className="block text-[13px] text-haze">Los Cabos, México</span>
            </span>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8" data-reveal>
            {caseStudy.stats.map((s, i) => (
              <div key={s.label} className={i === 0 ? "col-span-2" : ""}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className={`display block leading-[0.95] ${i === 0 ? "text-[64px] sm:text-[80px]" : "text-[30px] sm:text-[36px]"}`}>{s.value}</span>
                  <span className="mt-2 block text-[14px] leading-snug text-haze sm:text-[15px]">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative isolate h-[340px] overflow-hidden rounded-[28px] bg-black ring-1 ring-white/[0.08] sm:h-[460px] lg:h-auto" data-fade>
          <Image
            src={caseStudy.photos.operacion.src}
            alt={caseStudy.photos.operacion.alt}
            fill
            quality={90}
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover"
            style={{ objectPosition: "35% 50%" }}
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
          <p className="absolute bottom-6 left-6 right-6 max-w-md text-[14px] leading-relaxed text-mist/85 sm:text-[16px]">
            {caseStudy.photos.operacion.caption}
          </p>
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

    </Section>
  );
}
