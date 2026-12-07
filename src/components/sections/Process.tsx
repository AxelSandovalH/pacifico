import Image from "next/image";
import { reasons } from "@/content/site";
import { processSteps } from "@/content/process";
import { Section, SectionHead } from "@/components/ui/Section";

/**
 * Cómo trabajamos: 3 tarjetas altas, cada una con la foto de lo que pasa en ese
 * paso, el número grande, un titular corto y dos líneas de detalle. Abajo, las
 * tres razones con una línea cada una.
 */
export function Process() {
  return (
    <Section id="proceso" labelledBy="proceso-t">
      <SectionHead id="proceso-t" label="Cómo trabajamos" title="De la primera llamada a producción." />

      <ol className="wrap mt-14 grid gap-5 md:mt-16 md:grid-cols-3">
        {processSteps.map((p) => (
          <li key={p.n} data-fade>
            <div className="relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[28px] bg-black p-7 ring-1 ring-white/[0.08] sm:p-8 md:aspect-[3/5] lg:aspect-[3/4]">
              {/* Envoltura propia: la foto se descubre con el scroll sin recortar el texto */}
              <div className="absolute inset-0 -z-10">
                <Image src={p.photo.src} alt={p.photo.alt} fill quality={85} sizes="(min-width: 768px) 33vw, 92vw" className="object-cover" />
              </div>
              <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/70 to-black/10" />
              <span aria-hidden className="display absolute left-7 top-6 text-[72px] leading-none text-white/90 sm:left-8 sm:text-[88px]">
                {p.n}
              </span>
              <p className="label text-sky">{p.label}</p>
              <h3 className="t-card mt-3 [text-wrap:balance]">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-mist/75">{p.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <ul className="wrap mt-16 grid gap-8 md:mt-20 md:grid-cols-3">
        {reasons.map((r) => (
          <li key={r.title} className="relative pt-6" data-fade>
            <span aria-hidden data-line className="absolute inset-x-0 top-0 h-px bg-white/15" />
            <h3 className="text-[19px] font-medium leading-snug text-mist sm:text-[21px]">{r.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-haze">{r.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
