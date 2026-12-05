import Image from "next/image";
import type { Shot } from "@/content/site";
import { Section, SectionHead } from "@/components/ui/Section";
import { ProductActions } from "@/components/ui/Links";
import { ShotCard } from "@/components/ui/ShotCard";

/**
 * Capítulo de un producto con fotos (FleetNautic, Tractio): encabezado,
 * una foto panorámica grande y tres fotos con lo que resuelve.
 */
export function ProductChapter({
  id,
  name,
  title,
  text,
  site,
  brand,
  cover,
  shots,
}: {
  id: string;
  name: string;
  title: string;
  text: string;
  site: string;
  /** Colores de marca: el del botón y el de etiquetas y enlaces */
  brand: { button: string; text: string; link: string };
  cover: { src: string; alt: string; position?: string };
  shots: Shot[];
}) {
  const titleId = `${id}-t`;
  return (
    <Section id={id} labelledBy={titleId}>
      <SectionHead
        id={titleId}
        label={name}
        color={brand.text}
        title={title}
        aside={text}
        action={<ProductActions site={site} color={brand.button} linkColor={brand.link} interes={name.toLowerCase()} />}
      />
      <div className="wrap mt-14 md:mt-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-card sm:aspect-[21/9]" data-zoom>
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            quality={90}
            sizes="(min-width: 1296px) 1200px, 100vw"
            className="object-cover"
            style={cover.position ? { objectPosition: cover.position } : undefined}
          />
        </div>
        <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-6">
          {shots.map((s) => (
            <ShotCard key={s.label} shot={s} color={brand.text} />
          ))}
        </ul>
      </div>
    </Section>
  );
}
