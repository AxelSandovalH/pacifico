/**
 * Preguntas de la agenda (ver ui/Agenda). Primero el cliente elige qué le
 * interesa; luego contesta dos preguntas de ese producto y para cuándo lo
 * necesita. Las respuestas llegan como notas de la cita en QuickTurno.
 */

export type Pregunta = { clave: string; texto: string; opciones: string[] };

export type Interes = {
  id: string;
  nombre: string;
  /** Para qué sirve, en dos o tres palabras */
  tipo: string;
  icono: string;
  /** Color del recuadro del ícono */
  fondo: string;
  preguntas: Pregunta[];
};

const HOY_USA = ["Papel o libreta", "Excel", "WhatsApp", "Otro sistema"];

export const intereses: Interes[] = [
  {
    id: "fleetnautic",
    nombre: "FleetNautic",
    tipo: "Flotas náuticas",
    icono: "/assets/iconos/fleetnautic.svg",
    fondo: "#0b132b",
    preguntas: [
      { clave: "Embarcaciones", texto: "¿Cuántas embarcaciones operas?", opciones: ["1 a 3", "4 a 10", "11 a 25", "Más de 25"] },
      { clave: "Reservas hoy en", texto: "¿Con qué llevas hoy tus reservas y salidas?", opciones: HOY_USA },
    ],
  },
  {
    id: "tractio",
    nombre: "Tractio",
    tipo: "Flotas de transporte",
    icono: "/assets/iconos/tractio.svg",
    fondo: "#080b14",
    preguntas: [
      { clave: "Unidades", texto: "¿Cuántas unidades tiene tu flota?", opciones: ["1 a 5", "6 a 20", "21 a 50", "Más de 50"] },
      { clave: "Viajes y gastos hoy en", texto: "¿Con qué controlas hoy viajes y gastos?", opciones: HOY_USA },
    ],
  },
  {
    id: "patioyms",
    nombre: "PatioYMS",
    tipo: "Patios de contenedores",
    icono: "/assets/patioyms/icono.png",
    fondo: "#050b16",
    preguntas: [
      { clave: "Contenedores en patio", texto: "¿Cuántos contenedores manejas en patio?", opciones: ["Menos de 200", "200 a 1,000", "1,001 a 5,000", "Más de 5,000"] },
      { clave: "Patio hoy en", texto: "¿Con qué controlas hoy tu patio?", opciones: HOY_USA },
    ],
  },
  {
    id: "quickturno",
    nombre: "QuickTurno",
    tipo: "Citas por WhatsApp",
    icono: "/assets/qt-logo.svg",
    fondo: "#2e1065",
    preguntas: [
      { clave: "Giro", texto: "¿Qué tipo de negocio tienes?", opciones: ["Salud", "Belleza y spa", "Servicios a domicilio", "Otro"] },
      { clave: "Citas por semana", texto: "¿Cuántas citas atiendes por semana?", opciones: ["Menos de 20", "20 a 50", "51 a 150", "Más de 150"] },
    ],
  },
  {
    id: "xayac",
    nombre: "Xayac",
    tipo: "Checador de asistencia",
    icono: "/assets/iconos/xayac.svg",
    fondo: "#2a0a10",
    preguntas: [
      { clave: "Personas que checan", texto: "¿Cuántas personas checan?", opciones: ["1 a 15", "16 a 50", "51 a 150", "Más de 150"] },
      { clave: "Dónde checan", texto: "¿Dónde checan?", opciones: ["En un solo lugar", "En varias sucursales", "En campo", "Combinado"] },
    ],
  },
  {
    id: "procura",
    nombre: "Procura",
    tipo: "Compras",
    icono: "/assets/procura-icon.svg",
    fondo: "#2b2f32",
    preguntas: [
      { clave: "Compras al mes", texto: "¿Cuántas compras haces al mes?", opciones: ["Menos de 20", "20 a 100", "101 a 500", "Más de 500"] },
      { clave: "Compras hoy en", texto: "¿Con qué controlas hoy tus compras?", opciones: ["Correo y WhatsApp", "Excel", "Un ERP", "Otro sistema"] },
    ],
  },
  {
    id: "medida",
    nombre: "A la medida",
    tipo: "Pacífico Studio",
    icono: "/brand/logo-mark.png",
    fondo: "#111827",
    preguntas: [
      { clave: "Quiere resolver", texto: "¿Qué quieres resolver?", opciones: ["Operación", "Ventas y reservas", "Finanzas y reportes", "Otra cosa"] },
      { clave: "Hoy tiene", texto: "¿Qué usas hoy?", opciones: ["Nada todavía", "Excel", "Un sistema que no me funciona", "Varios sistemas sueltos"] },
    ],
  },
];

export const cuando: Pregunta = {
  clave: "Para cuándo",
  texto: "¿Para cuándo lo necesitas?",
  opciones: ["Este mes", "En 1 a 3 meses", "Sólo estoy explorando"],
};
