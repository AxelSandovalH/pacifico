import type { Metadata } from "next";
import { products } from "@/content/sides";
import { SidePage } from "@/components/layout/SidePage";
import { VideoHero } from "@/components/sections/VideoHero";
import { ProductBanners } from "@/components/sections/ProductBanners";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Pacífico Products — Software listo para operar",
  description:
    "FleetNautic, Tractio, PatioYMS, QuickTurno, Xayac y Procura: productos de Pacífico para flotas, transporte, patios de contenedores, citas, asistencia y compras.",
};

const chapters = [
  { id: "inicio", label: "Inicio" },
  { id: "fleetnautic", label: "FleetNautic" },
  { id: "tractio", label: "Tractio" },
  { id: "patioyms", label: "PatioYMS" },
  { id: "quickturno", label: "QuickTurno" },
  { id: "xayac", label: "Xayac" },
  { id: "procura", label: "Procura" },
  { id: "contacto", label: "Contacto" },
];

/** Pacífico Products: software propio, listo para contratar y usar */
export default function Productos() {
  return (
    <SidePage side="products" chapters={chapters}>
      <VideoHero side={products} backdrop="tortuga" />
      <ProductBanners />
      <Contact />
    </SidePage>
  );
}
