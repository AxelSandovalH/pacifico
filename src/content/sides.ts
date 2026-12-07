/**
 * Portada de cada lado de Pacífico: Studio y Products. Poco texto a propósito:
 * rótulo, titular y dos acciones sobre el video del animal.
 */

export type Side = {
  /** Rótulo sobre el titular */
  label: string;
  title: string;
  /** Titular corto que va en grande (un lema); si es una frase larga, va más chico */
  big: boolean;
  /** Botón principal: abre la agenda de llamadas dentro del sitio */
  primary: { label: string };
  secondary: { href: string; label: string };
};

export const studio: Side = {
  label: "Pacífico Studio · Software a la medida",
  title: "Think Beyond.",
  big: true,
  primary: { label: "Agenda una llamada" },
  secondary: { href: "#proceso", label: "Cómo trabajamos" },
};

export const products: Side = {
  label: "Pacífico Products · Software listo para operar",
  title: "Productos listos para operar tu negocio.",
  big: false,
  primary: { label: "Agenda una demo" },
  secondary: { href: "#fleetnautic", label: "Ver los productos" },
};
