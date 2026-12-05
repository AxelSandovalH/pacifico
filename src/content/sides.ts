import { bookingUrl } from "./site";

/**
 * Los dos lados de Pacífico. El mismo texto abre la pantalla de entrada (cada
 * puerta es su hero) y la portada de cada página, así no se desfasan.
 */

export type Side = {
  href: string;
  name: string;
  /** Rótulo corto sobre el titular */
  label: string;
  /** Titular en renglones */
  title: string[];
  sub: string;
  primary: { href: string; label: string };
  secondary: { href: string; label: string };
  /** Videos de fondo en public/assets/oceano; si son dos, se turnan */
  videos: string[];
};

export const studio: Side = {
  href: "/studio",
  name: "Studio",
  label: "Pacífico Studio · Software a la medida, hecho en Manzanillo",
  title: ["Software que opera", "negocios reales."],
  sub: "Diseñamos y construimos sistemas a la medida para empresas que no pueden detenerse, desde el diagnóstico hasta que tu equipo lo usa todos los días.",
  primary: { href: bookingUrl, label: "Agenda una llamada" },
  secondary: { href: "#proceso", label: "Cómo trabajamos" },
  videos: ["medusa-naranja", "medusa-azul"],
};

export const products: Side = {
  href: "/productos",
  name: "Products",
  label: "Pacífico Products · Software listo para operar",
  title: ["Productos listos para", "operar tu negocio."],
  sub: "Software que ya funciona en flotas, transporte, reservas y nómina. Lo contratas, lo configuramos contigo y empiezas a usarlo.",
  primary: { href: bookingUrl, label: "Agenda una demo" },
  secondary: { href: "#productos", label: "Ver los productos" },
  videos: ["tortuga"],
};

export const sides = [studio, products];
