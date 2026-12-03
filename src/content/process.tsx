import { EvolveArt, HubArt, MapArt, WeeksArt, WireArt } from "@/components/visuals/Art";

/** Etapas de "Cómo trabajamos", cada una con su ilustración */
export const processSteps = [
  {
    label: "Entendemos",
    title: "Primero entendemos tu operación.",
    art: <MapArt />,
    details: [
      { lead: "Vamos a donde pasa el trabajo.", body: "Vemos cómo opera tu equipo hoy, con qué herramientas y dónde se pierde tiempo o dinero." },
      { lead: "Priorizamos lo que más pesa.", body: "Empezamos por el proceso que más impacto tiene en tu negocio, no por el más fácil." },
    ],
  },
  {
    label: "Diseñamos",
    title: "Diseñamos antes de programar.",
    art: <WireArt />,
    details: [
      { lead: "Flujos y pantallas claras.", body: "Convertimos tus procesos en flujos, pantallas, datos e integraciones que tu equipo entiende." },
      { lead: "Lo validas antes de construir.", body: "Revisas el diseño con nosotros y ajustamos antes de escribir una línea de código." },
    ],
  },
  {
    label: "Construimos",
    title: "Avances que puedes usar cada semana.",
    art: <WeeksArt />,
    details: [
      { lead: "Entregas semanales.", body: "Desde la primera semana ves partes del sistema funcionando, no una sorpresa al final." },
      { lead: "A producción, con tu equipo.", body: "Lanzamos por etapas y acompañamos a tu equipo mientras adopta el sistema." },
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
      { lead: "Medimos y mejoramos.", body: "Revisamos cómo se usa el sistema y agregamos lo que tu operación vaya necesitando." },
      { lead: "Infraestructura en la nube.", body: "Respaldos e infraestructura que crece contigo." },
    ],
  },
];
