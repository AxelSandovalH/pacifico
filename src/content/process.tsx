import { EvolveArt, HubArt, MapArt, WeeksArt, WireArt } from "@/components/visuals/Art";

/** Etapas de "Cómo trabajamos", cada una con su ilustración */
export const processSteps = [
  {
    label: "Entendemos",
    title: "Antes de escribir código, entendemos tu negocio.",
    art: <MapArt />,
    details: [
      { lead: "Vamos a donde pasa el trabajo.", body: "Vemos cómo opera tu equipo hoy, con qué herramientas y dónde se pierde tiempo o dinero." },
      { lead: "Priorizamos lo que más pesa.", body: "Empezamos por el proceso que más impacto tiene en tu negocio, no por el más fácil." },
    ],
  },
  {
    label: "Diseñamos",
    title: "Una arquitectura clara antes de programar.",
    art: <WireArt />,
    details: [
      { lead: "Flujos, pantallas, datos e integraciones.", body: "Convertimos tus procesos en un sistema diseñado alrededor de la forma en que realmente opera tu negocio." },
      { lead: "Lo validas antes de construir.", body: "Revisas el diseño con nosotros y ajustamos antes de escribir una línea de código." },
    ],
  },
  {
    label: "Construimos",
    title: "Sistemas hechos para producción, no para una demo.",
    art: <WeeksArt />,
    details: [
      { lead: "No nos quedamos en el prototipo.", body: "Construimos sistemas que tienen que funcionar cuando el negocio está operando: infraestructura, seguridad y rendimiento desde el principio." },
      { lead: "Entregas semanales.", body: "Desde la primera semana ves partes del sistema funcionando, no una sorpresa al final." },
    ],
  },
  {
    label: "Integraciones",
    title: "Se conecta con lo que ya usas.",
    art: <HubArt />,
    details: [
      { lead: "Facturación CFDI del SAT.", body: "Emisión, recepción y conciliación de facturas." },
      { lead: "WhatsApp, pagos y bancos.", body: "Mensajes, cobros con tarjeta y conciliación bancaria en el mismo flujo." },
      { lead: "Pesos y dólares.", body: "Operación y reportes en las dos monedas." },
    ],
  },
  {
    label: "Evolucionamos",
    title: "Y seguimos después del lanzamiento.",
    art: <EvolveArt />,
    details: [
      { lead: "Medimos, mejoramos y agregamos capacidades.", body: "Revisamos cómo se usa el sistema y lo hacemos crecer conforme tu operación lo necesita." },
      { lead: "Infraestructura en la nube.", body: "Respaldos e infraestructura que crece contigo." },
    ],
  },
];
