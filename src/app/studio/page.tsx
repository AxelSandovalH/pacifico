import type { Metadata } from "next";
import { studio } from "@/content/sides";
import { SidePage } from "@/components/layout/SidePage";
import { VideoHero } from "@/components/sections/VideoHero";
import { CaseStudy } from "@/components/sections/CaseStudy";
import { Process } from "@/components/sections/Process";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { JellyPass } from "@/components/visuals/JellyPass";

export const metadata: Metadata = {
  title: "Pacífico Studio — Software a la medida",
  description:
    "Diseñamos y construimos sistemas a la medida para empresas que no pueden detenerse. Desarrollo de software en Manzanillo, Colima.",
};

const chapters = [
  { id: "inicio", label: "Inicio" },
  { id: "caso", label: "Caso real" },
  { id: "proceso", label: "Cómo trabajamos" },
  { id: "nosotros", label: "Nosotros" },
  { id: "contacto", label: "Contacto" },
];

/** Pacífico Studio: proyectos a la medida, del diagnóstico a la operación diaria */
export default function Studio() {
  return (
    <SidePage side="studio" chapters={chapters} swimmer={<JellyPass />}>
      <VideoHero side={studio} backdrop="medusas" />
      <CaseStudy />
      <Process />
      <About />
      <Contact />
    </SidePage>
  );
}
