import type { Metadata } from "next";
import { products } from "@/content/sides";
import { SidePage } from "@/components/layout/SidePage";
import { Hero } from "@/components/sections/Hero";
import { Products } from "@/components/sections/Products";
import { FleetNautic } from "@/components/sections/FleetNautic";
import { Tractio } from "@/components/sections/Tractio";
import { QuickTurno } from "@/components/sections/QuickTurno";
import { Xayac } from "@/components/sections/Xayac";
import { Family } from "@/components/sections/Family";
import { Connect } from "@/components/sections/Connect";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Pacífico Products — Software listo para operar",
  description:
    "FleetNautic, Tractio, QuickTurno, Xayac y más: productos de Pacífico para flotas, transporte, reservas y nómina.",
};

const chapters = [
  { id: "inicio", label: "Inicio" },
  { id: "productos", label: "Productos" },
  { id: "fleetnautic", label: "FleetNautic" },
  { id: "tractio", label: "Tractio" },
  { id: "quickturno", label: "QuickTurno" },
  { id: "xayac", label: "Xayac" },
  { id: "familia", label: "Más de la casa" },
  { id: "conecta", label: "Todo se conecta" },
  { id: "contacto", label: "Contacto" },
];

/** Pacífico Products: software propio, listo para contratar y usar */
export default function Productos() {
  return (
    <SidePage side="products" chapters={chapters}>
      <Hero
        label={products.label}
        title={products.title}
        sub={products.sub}
        primary={products.primary}
        secondary={products.secondary}
        next={{ href: "#productos", label: "Ver los productos" }}
        backdrop="tortuga"
      />
      <Products />
      <FleetNautic />
      <Tractio />
      <QuickTurno />
      <Xayac />
      <Family />
      <Connect />
      <Contact />
    </SidePage>
  );
}
