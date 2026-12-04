import { organizationJsonLd } from "@/content/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Motion } from "@/components/layout/Motion";
import { ScrollRail } from "@/components/layout/ScrollRail";
import { Hero } from "@/components/sections/Hero";
import { Products } from "@/components/sections/Products";
import { YourCase } from "@/components/sections/your-case/YourCase";
import { CaseStudy } from "@/components/sections/CaseStudy";
import { FleetNautic } from "@/components/sections/FleetNautic";
import { QuickTurno } from "@/components/sections/QuickTurno";
import { Xayac } from "@/components/sections/Xayac";
import { Tractio } from "@/components/sections/Tractio";
import { Family } from "@/components/sections/Family";
import { Connect } from "@/components/sections/Connect";
import { Process } from "@/components/sections/Process";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";

/**
 * Página principal de Pacífico. Solo acomoda las secciones en orden; los
 * textos y datos viven en `src/content` y cada sección en `components/sections`.
 */
export default function Home() {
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
      <Header />
      <ScrollRail />
      <main id="contenido">
        <Hero />
        <Products />
        <YourCase />
        <CaseStudy />
        <FleetNautic />
        <Tractio />
        <QuickTurno />
        <Xayac />
        <Family />
        <Connect />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
