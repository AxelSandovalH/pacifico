import type { ReactNode } from "react";
import { organizationJsonLd } from "@/content/site";
import { Header, type Side } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Motion } from "@/components/layout/Motion";
import { ScrollRail, type Chapter } from "@/components/layout/ScrollRail";
import { MantaPass } from "@/components/visuals/MantaPass";

/** Armazón de las páginas de Studio y Products: encabezado, recorrido, secciones y pie */
export function SidePage({ side, chapters, children }: { side: Side; chapters: Chapter[]; children: ReactNode }) {
  return (
    <div id="top" className="overflow-x-clip bg-ink text-mist">
      <a
        href="#contenido"
        className="sr-only z-[60] rounded-full bg-mist px-5 py-3 text-sm text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Saltar al contenido
      </a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      <Motion />
      <Header side={side} />
      <ScrollRail chapters={chapters} />
      {/* La mantarraya nada detrás del contenido: el hero, las tarjetas y el pie la tapan */}
      <MantaPass />
      <main id="contenido" className="relative z-[1]">
        {children}
      </main>
      <Footer />
    </div>
  );
}
