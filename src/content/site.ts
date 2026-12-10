/**
 * Textos y datos de la página principal. Aquí se edita el contenido; los
 * componentes de `components/sections` solo lo acomodan.
 *
 * Regla: nada de cifras, testimonios ni datos inventados. Los números del caso
 * real salen del repositorio de Papillon ERP; los ejemplos de las tarjetas
 * (citas, salidas, viajes) son ilustrativos y así se rotulan en el código.
 */

export const contactEmail = "contacto@somospacifico.tech";

/* ─── Productos ─── */

/** Banners de la página de productos: uno a pantalla completa por producto, que lleva a su sitio */
export type Banner = {
  /** Ancla en la página y producto que se marca en la agenda */
  id: string;
  name: string;
  kind: string;
  line: string;
  site: string;
  /** Color de marca para el rótulo y el brillo */
  color: string;
  /** Fondo detrás de la foto (o en su lugar) */
  fondo: string;
  foto?: { src: string; alt: string; position?: string };
  /** Sin foto: el logo o el equipo, grande a la derecha sobre el color de marca */
  arte?: { src: string; width: number; height: number; tall?: boolean };
  /** Video de la pantalla del equipo, recortado sobre la foto del `arte` (mismo origen de imagen) */
  pantalla?: { video: string; poster: string };
  /** Ícono del producto, junto al rótulo */
  logo: { src: string; width: number; height: number };
};

export const banners: Banner[] = [
  {
    id: "fleetnautic",
    name: "FleetNautic",
    kind: "Flotas náuticas",
    line: "Cada salida, con su barco, su tripulación y su ingreso.",
    site: "https://www.fleetnautic.com",
    color: "#2dd4bf",
    fondo: "#03141a",
    foto: { src: "/assets/nautica/bahia-cabo.jpg", alt: "Barcos saliendo en la bahía de Cabo San Lucas" },
    logo: { src: "/assets/iconos/fleetnautic.svg", width: 306, height: 147 },
  },
  {
    id: "tractio",
    name: "Tractio",
    kind: "Flotas de transporte",
    line: "Cada viaje, con su unidad, su operador y su utilidad.",
    site: "https://www.tractio.com.mx",
    color: "#5b93ff",
    fondo: "#080b14",
    foto: { src: "/assets/tractio/camion-atardecer.jpg", alt: "Tractocamión con las luces encendidas en carretera al atardecer" },
    logo: { src: "/assets/iconos/tractio.svg", width: 320, height: 320 },
  },
  {
    id: "patioyms",
    name: "PatioYMS",
    kind: "Patios de contenedores",
    line: "Cada contenedor, con su posición, sus movimientos y su historial.",
    site: "https://www.patioyms.com",
    color: "#22c3f3",
    fondo: "#050b16",
    foto: { src: "/assets/patioyms/patio-3d.jpg", alt: "Vista 3D de un patio de contenedores en PatioYMS", position: "80% center" },
    logo: { src: "/assets/patioyms/icono.png", width: 400, height: 320 },
  },
  {
    id: "quickturno",
    name: "QuickTurno",
    kind: "Citas por WhatsApp",
    line: "Tu WhatsApp contesta, cobra el anticipo y agenda solo.",
    site: "https://www.quickturno.app",
    color: "#a78bfa",
    fondo: "#0c0a14",
    arte: { src: "/assets/qt-logo.svg", width: 640, height: 780 },
    logo: { src: "/assets/qt-logo.svg", width: 790, height: 957 },
  },
  {
    id: "xayac",
    name: "Xayac",
    kind: "Checador de asistencia",
    line: "Huella, tarjeta o celular, y las horas directo a la nómina.",
    site: "https://www.xayac.com",
    color: "#ff4d5e",
    fondo: "#000000",
    arte: { src: "/assets/xayac/checador-penumbra.webp", width: 2200, height: 2718, tall: true },
    pantalla: { video: "/assets/xayac/pantalla.mp4", poster: "/assets/xayac/pantalla.webp" },
    logo: { src: "/assets/iconos/xayac.svg", width: 720, height: 664 },
  },
  {
    id: "procura",
    name: "Procura",
    kind: "Compras",
    line: "De la requisición al pago, con el CFDI conciliado.",
    site: "https://www.procuraos.app",
    color: "#f59e0b",
    fondo: "#14110a",
    foto: { src: "/assets/p-almacen.jpg", alt: "Almacén con anaqueles de mercancía" },
    logo: { src: "/assets/procura-icon.svg", width: 745, height: 745 },
  },
];

/* ─── Caso real: lo que Papillon Yachts opera en el sistema ─── */

export const caseStudy = {
  title: "Papillon Yachts opera su flota en Los Cabos con un ERP que construimos.",
  lead: "Lo usan todos los días para reservar, operar y mantener su flota de yates.",
  site: "https://www.papillonyachts.com",
  logo: "/assets/papillon-icon-white.svg",
  /**
   * Módulos: de axelsandoval.dev, quien construyó el sistema. Flota, esloras y
   * reseñas: de papillonyachts.com (13 embarcaciones listadas, de 28 a 110 pies;
   * "more than 2,000 excellent reviews" en TripAdvisor y Google).
   */
  stats: [
    { value: "28", label: "módulos en producción" },
    { value: "13", label: "embarcaciones en su flota" },
    { value: "28–110", label: "pies de eslora, de lancha a megayate" },
    { value: "+2,000", label: "reseñas excelentes en TripAdvisor y Google" },
  ],
  /** Fotos del portafolio del equipo (axelsandoval.dev): la flota real y el ERP en uso */
  photos: {
    flota: {
      src: "/assets/papillon/flota-mar.jpg",
      alt: "La flota de Papillon Yachts anclada frente a los acantilados de Los Cabos",
      caption: "La flota de Papillon en una bahía de Los Cabos",
    },
    operacion: {
      src: "/assets/papillon/flota-computadora.jpg",
      alt: "El ERP de Papillon abierto en una laptop, con las embarcaciones de la flota en pantalla",
      caption: "El equipo de Papillon revisa su flota en el ERP, todos los días.",
    },
  },
  areas: [
    { label: "Reservaciones", text: "Cada reserva con sus pasajeros, su transporte y sus extras, en pesos o en dólares." },
    { label: "Operación", text: "Las salidas del día con barco y tripulación asignados, en embarcaciones propias y subarrendadas." },
    { label: "Flota y equipo", text: "El mantenimiento de cada embarcación y la nómina de la tripulación, en el mismo sistema." },
  ],
};

/* ─── Cómo trabajamos ─── */

/** Por qué con nosotros: una frase y una línea de detalle cada una */
export const reasons = [
  { title: "Operamos nuestros propios productos.", body: "Sabemos lo que pasa después del lanzamiento porque mantenemos nuestro software todos los días." },
  { title: "Hablas directo con quien lo construye.", body: "Sin intermediarios: tratas con los ingenieros que escriben el código." },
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
  description: "Empresa de desarrollo de software a la medida en Manzanillo, Colima, creadora de FleetNautic, Tractio, PatioYMS, QuickTurno, Xayac y Procura.",
  address: { "@type": "PostalAddress", addressLocality: "Manzanillo", addressRegion: "Colima", addressCountry: "MX" },
};
