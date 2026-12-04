import { products } from "@/content/site";
import { Section, SectionHead } from "@/components/ui/Section";
import { ProductShowcase } from "@/components/ui/ProductShowcase";

export function Products() {
  return (
    <Section id="productos" labelledBy="productos-t" line={false}>
      <SectionHead
        id="productos-t"
        label="Productos"
        title="Nuestros productos"
        aside="Los diseñamos, los construimos y los mantenemos nosotros. Cada uno resuelve una operación completa, de principio a fin."
      />
      <ProductShowcase items={products} label="Nuestros productos" />
    </Section>
  );
}
