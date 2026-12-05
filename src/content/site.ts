/**
 * Textos y datos de la página principal. Aquí se edita el contenido; los
 * componentes de `components/sections` solo lo acomodan.
 *
 * Regla: nada de cifras, testimonios ni datos inventados. Los números del caso
 * real salen del repositorio de Papillon ERP; los ejemplos de las tarjetas
 * (citas, salidas, viajes) son ilustrativos y así se rotulan en el código.
 */

export const contactEmail = "contacto@somospacifico.tech";

/** Página de reservas en QuickTurno: llamadas y demos se agendan ahí (como en xayac.com) */
export const bookingUrl = "https://www.quickturno.app/book/axel-sandoval-dev";

/* ─── Productos ─── */

export type CardVisual =
  | { type: "photo"; src: string; alt: string; position?: string }
  | { type: "logo"; src: string; tint: string }
  | { type: "phone" }
  | { type: "kiosk" };

export type ProductCardData = {
  name: string;
  /** Ancla de su capítulo en la página o su sitio externo */
  href: string;
  external?: boolean;
  line: string;
  /** Categoría corta que va bajo el número */
  kind: string;
  /** Dos cosas que resuelve, en la fila de abajo */
  does: [string, string];
  visual: CardVisual;
  /** Brillo de fondo para las tarjetas sin foto */
  glow?: string;
};

/** Los cuatro productos con capítulo propio en la página */
export const products: ProductCardData[] = [
  {
    name: "FleetNautic",
    href: "#fleetnautic",
    line: "Cada salida, con su barco, su tripulación y su ingreso.",
    kind: "Flotas náuticas",
    does: ["Salidas y reservas", "Ingresos en pesos y dólares"],
    visual: { type: "photo", src: "/assets/nautica/yate-mar.jpg", alt: "Yate navegando en agua turquesa", position: "45% 50%" },
  },
  {
    name: "Tractio",
    href: "#tractio",
    line: "Cada viaje, con su unidad, su operador y su utilidad.",
    kind: "Flotas de transporte",
    does: ["Viajes y gastos", "Facturas XML del SAT"],
    visual: { type: "photo", src: "/assets/tractio/patio-aereo.jpg", alt: "Vista aérea de un patio con tráileres estacionados" },
  },
  {
    name: "QuickTurno",
    href: "#quickturno",
    line: "Tu WhatsApp agenda solo.",
    kind: "Citas",
    does: ["Agenda por WhatsApp", "Recordatorios"],
    visual: { type: "phone" },
    glow: "rgba(124,58,237,0.45)",
  },
  {
    name: "Xayac",
    href: "#xayac",
    line: "Asistencia que sí sabe dónde estás.",
    kind: "Asistencia",
    does: ["Huella, RFID y cámara", "Directo a nómina"],
    visual: { type: "kiosk" },
    glow: "rgba(225,29,46,0.4)",
  },
];

/** Los demás productos y proyectos de la casa */
export const family: ProductCardData[] = [
  {
    name: "Procura",
    href: "https://www.procuraos.app",
    external: true,
    line: "De la requisición al pago.",
    kind: "Compras",
    does: ["Requisición a pago", "CFDI conciliado"],
    visual: { type: "logo", src: "/assets/procura-icon.svg", tint: "rgba(245,158,11,0.35)" },
  },
  {
    name: "Papillon ERP",
    href: "https://www.papillonyachts.com",
    external: true,
    line: "El sistema con el que opera Papillon Yachts.",
    kind: "A la medida",
    does: ["ERP náutico", "Caso de estudio"],
    visual: { type: "logo", src: "/assets/papillon-icon-white.svg", tint: "rgba(148,163,184,0.3)" },
  },
  {
    name: "Cabo Rico",
    href: "https://www.caboricotours.com",
    external: true,
    line: "Concierge digital para viajes de lujo.",
    kind: "Turismo",
    does: ["Viajes a la medida", "Los Cabos"],
    visual: { type: "photo", src: "/assets/work-caborico-hero.jpg", alt: "Paisaje de Los Cabos para Cabo Rico" },
  },
];

/* ─── Caso real: lo que Papillon Yachts opera en el sistema ─── */

export const caseStudy = {
  title: "Papillon Yachts opera su flota en Los Cabos con un ERP que construimos.",
  areas: [
    { label: "Reservaciones", text: "Cada reserva con sus pasajeros, su transporte y sus extras, en pesos o en dólares." },
    { label: "Operación", text: "Las salidas del día con barco y tripulación asignados, en embarcaciones propias y subarrendadas." },
    { label: "Flota y equipo", text: "El mantenimiento de cada embarcación y la nómina de la tripulación, en el mismo sistema." },
  ],
};

/* ─── Capítulos de producto ─── */

export type Shot = { src: string; alt: string; label: string; text: string };

export const fleetShots: Shot[] = [
  { src: "/assets/nautica/marina-aerea.jpg", alt: "Vista aérea de una marina con yates atracados", label: "Flota", text: "Cada embarcación, con su estado y su rentabilidad." },
  { src: "/assets/nautica/pescador-cubierta.jpg", alt: "Pescador en la cubierta de un yate de pesca deportiva", label: "Operación", text: "Todas las salidas del día, con barco y tripulación asignados." },
  { src: "/assets/nautica/canas-estela.jpg", alt: "Cañas de pesca en la popa de un yate en movimiento", label: "Finanzas", text: "El ingreso de cada salida, en pesos y dólares, al momento." },
];

export const tractioShots: Shot[] = [
  { src: "/assets/tractio/tractocamion.jpg", alt: "Tractocamión estacionado junto a la carretera", label: "Flota", text: "Cada unidad y cada operador, con su utilidad por viaje." },
  { src: "/assets/tractio/inspeccion-cabina.jpg", alt: "Operador revisando la cabina de su tractocamión", label: "Operación", text: "Checklist con fotos al regreso; si hay daño, la orden de servicio se crea sola." },
  { src: "/assets/tractio/gasolinera-camion.jpg", alt: "Tractocamión cargando combustible en una gasolinera", label: "Finanzas", text: "Los tickets se leen por foto y las facturas XML quedan ligadas a su viaje." },
];

export const quickTurnoPoints: [string, string][] = [
  ["Contesta al instante.", "Aunque te escriban a las 11 de la noche."],
  ["Cobra anticipos.", "Manda el link de pago y aparta el horario."],
  ["Confirma un día antes.", "Menos citas perdidas, sin que muevas un dedo."],
];

/* ─── Cómo trabajamos ─── */

export const services = ["Sistemas de negocio", "Reservas y pagos", "Automatización con WhatsApp", "Paneles y reportes", "Apps y kioskos", "Modernización y nube"];

export const reasons = [
  { title: "Operamos nuestros propios productos.", body: "Sabemos lo que pasa después del lanzamiento porque usamos y mantenemos nuestro software todos los días." },
  { title: "Hablas con quien lo construye.", body: "Sin intermediarios: tratas directo con los ingenieros que escriben el código." },
  { title: "Hecho para México.", body: "Facturas del SAT, pesos y dólares, y WhatsApp desde el primer día." },
];

/* ─── Nosotros ─── */

/** Fundadores de Pacífico */
export const team = [
  { name: "Axel Leonardo Sandoval Heredia", role: "Cofundador" },
  { name: "Jose Luis De Los Santos Sandoval", role: "Cofundador" },
  { name: "Victor Manuel Aguirre", role: "Cofundador" },
  { name: "Fabricio Gerrain Ramirez", role: "Cofundador" },
];

/* ─── Datos estructurados para buscadores ─── */

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Pacífico",
  url: "https://www.somospacifico.tech",
  logo: "https://www.somospacifico.tech/brand/logo-mark.png",
  email: contactEmail,
  description: "Empresa de desarrollo de software a la medida en Manzanillo, Colima, creadora de FleetNautic, Tractio, QuickTurno, Xayac y Procura.",
  address: { "@type": "PostalAddress", addressLocality: "Manzanillo", addressRegion: "Colima", addressCountry: "MX" },
};
