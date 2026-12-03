import { family, products } from "@/content/site";
import { Section, SectionHead } from "@/components/ui/Section";
import { ProductGrid } from "@/components/ui/ProductCard";
import { TextLink } from "@/components/ui/Links";

/** Los demás productos y proyectos de la casa; siguen la numeración de los cuatro de arriba */
export function Family() {
  return (
    <Section id="familia" labelledBy="familia-t">
      <SectionHead
        id="familia-t"
        label="Y también"
        title="Más de la casa."
        aside="Otros productos y proyectos que construimos y operamos."
        action={<TextLink href="#contacto">¿Cuál es para ti? Te ayudamos</TextLink>}
      />
      <ProductGrid items={family} label="Más productos de Pacífico" start={products.length + 1} />
    </Section>
  );
}
