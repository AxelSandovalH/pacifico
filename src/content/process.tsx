/**
 * Los 3 pasos de "Cómo trabajamos". Cada uno es una tarjeta con una foto de lo
 * que pasa en ese paso (Unsplash, ver public/assets/proceso/CREDITOS.md), un
 * titular corto y dos líneas de detalle.
 */
export const processSteps = [
  {
    n: "01",
    label: "Entendemos",
    title: "Vamos a donde pasa el trabajo antes de escribir código.",
    body: "Vemos cómo opera tu equipo hoy y dónde se pierde tiempo o dinero. Empezamos por el proceso con más impacto.",
    photo: { src: "/assets/proceso/entendemos-inventario.jpg", alt: "Una mujer revisa el inventario de un almacén con una tablet" },
  },
  {
    n: "02",
    label: "Diseñamos",
    title: "Flujos, pantallas y datos que revisas antes de programar.",
    body: "Diseñamos el sistema alrededor de cómo opera tu negocio, y lo apruebas antes de la primera línea de código.",
    photo: { src: "/assets/proceso/disenamos-pizarra.jpg", alt: "Una mujer dibuja un diagrama en una pizarra blanca" },
  },
  {
    n: "03",
    label: "Construimos",
    title: "Entregas cada semana, conectado a lo que ya usas.",
    body: "CFDI, WhatsApp, pagos y bancos, en pesos y dólares. Después del lanzamiento seguimos midiendo y mejorando.",
    photo: { src: "/assets/proceso/construimos-codigo.jpg", alt: "Código de programación en una pantalla oscura" },
  },
];
