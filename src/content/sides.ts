import { bookingUrl } from "./site";

/**
 * Portada de cada lado de Pacífico: Studio y Products.
 * Studio abre con el lema de la marca, centrado entre las dos medusas;
 * Products con su promesa, a la izquierda y la tortuga al otro lado.
 */

export type Side = {
  /** Rótulo sobre el titular */
  label: string;
  title: string;
  /** Centrado (animales a los dos lados) o a la izquierda (animal a la derecha) */
  align: "center" | "left";
  sub: string;
  primary: { href: string; label: string };
  secondary: { href: string; label: string };
  /** A dónde lleva el pie del hero */
  next: { href: string; label: string };
  /** Notas cortas del pie del hero */
  notes: [string, string];
};

export const studio: Side = {
  label: "Pacífico Studio",
  title: "Think Beyond.",
  align: "center",
  sub: "Diseñamos y construimos sistemas a la medida para empresas que no pueden detenerse, desde el diagnóstico hasta que tu equipo lo usa todos los días.",
  primary: { href: bookingUrl, label: "Agenda una llamada" },
  secondary: { href: "#proceso", label: "Cómo trabajamos" },
  next: { href: "#caso", label: "Ver el caso real" },
  notes: ["Software a la medida", "Hecho en Manzanillo, Colima"],
};

export const products: Side = {
  label: "Pacífico Products",
  title: "Productos listos para operar tu negocio.",
  align: "left",
  sub: "Software que ya funciona en flotas, transporte, reservas y nómina. Lo contratas, lo configuramos contigo y empiezas a usarlo.",
  primary: { href: bookingUrl, label: "Agenda una demo" },
  secondary: { href: "#productos", label: "Ver los productos" },
  next: { href: "#productos", label: "Ver los productos" },
  notes: ["Flotas · Transporte · Reservas · Nómina", "Hecho en Manzanillo, Colima"],
};
