import Image from "next/image";
import { team } from "@/content/site";
import { Section, SectionHead } from "@/components/ui/Section";

function initials(name: string) {
  return name
    .split(" ")
    .filter((w) => w.length > 2)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

export function About() {
  return (
    <Section id="nosotros" labelledBy="nosotros-t">
      <SectionHead
        id="nosotros-t"
        label="Nosotros"
        title="Desde Los Cabos, para negocios que no se detienen."
        aside="Somos un equipo pequeño de ingenieros. Construimos y operamos nuestros propios productos, así que pensamos como dueños."
      />
      <div className="wrap mt-14 md:mt-16">
        {/* Foto de Unsplash, ver public/assets/nautica/CREDITOS.md */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-card sm:aspect-[21/9]" data-zoom>
          <Image
            src="/assets/nautica/arco-cabo.jpg"
            alt="El Arco de Cabo San Lucas sobre agua turquesa"
            fill
            quality={90}
            sizes="(min-width: 1296px) 1200px, 100vw"
            className="object-cover"
          />
        </div>
        <ul className="mt-10 grid md:grid-cols-3 md:gap-6">
          {team.map((name) => (
            <li key={name} className="flex items-center gap-4 border-t border-white/10 py-5" data-fade>
              <span aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sky/15 text-sm font-semibold text-sky">
                {initials(name)}
              </span>
              <span>
                <span className="block text-[17px] font-medium leading-snug">{name}</span>
                <span className="block text-sm text-haze">Equipo Pacífico</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
