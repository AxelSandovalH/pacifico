import { organizationJsonLd } from "@/content/site";
import { Chooser } from "@/components/sections/Chooser";

/**
 * Entrada de Pacífico: el cliente elige entre Studio (software a la medida) y
 * Products (productos listos). Cada puerta tiene su página en /studio y /productos.
 */
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      <Chooser />
    </>
  );
}
