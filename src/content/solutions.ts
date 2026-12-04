/**
 * Catálogo para "Tu caso": qué sabe resolver cada producto y cómo se reconoce
 * en lo que escribe un prospecto. El motor (`lib/solution.ts`) busca estas
 * palabras y arma un ejemplo de solución con las piezas que coinciden.
 *
 * Las palabras van sin acentos y en minúsculas: el texto se normaliza igual.
 */

export type ProductId = "fleetnautic" | "quickturno" | "xayac" | "tractio" | "procura" | "medida";

export const productInfo: Record<ProductId, { name: string; color: string; line: string; href: string }> = {
  fleetnautic: { name: "FleetNautic", color: "#2dd4bf", line: "Reservas, flota y tripulación", href: "#fleetnautic" },
  quickturno: { name: "QuickTurno", color: "#a78bfa", line: "Tu WhatsApp agenda y cobra solo", href: "#quickturno" },
  xayac: { name: "Xayac", color: "#ff4d5e", line: "Asistencia y nómina", href: "#xayac" },
  tractio: { name: "Tractio", color: "#5b93ff", line: "Utilidad real por viaje", href: "#tractio" },
  procura: { name: "Procura", color: "#f59e0b", line: "Compras y facturas conciliadas", href: "#familia" },
  medida: { name: "A la medida", color: "#94a3b8", line: "Lo construimos para tu operación", href: "#proceso" },
};

/** Etapa del flujo: ordena los pasos de la entrada del cliente al reporte */
export type Stage = 1 | 2 | 3 | 4;

export type Capability = {
  id: string;
  /** Lo que detectamos, como lo diría el prospecto */
  pain: string;
  /** Módulo que lo resuelve */
  module: string;
  /** Paso del flujo, en presente */
  step: string;
  stage: Stage;
  product: ProductId;
  keywords: string[];
  integrations?: string[];
  /** Lo traen todos los productos: no suma para elegir producto */
  shared?: boolean;
};

export const capabilities: Capability[] = [
  {
    id: "whatsapp",
    pain: "Mensajes de clientes sin contestar a tiempo",
    module: "Atención automática por WhatsApp",
    step: "Tu WhatsApp contesta al instante, a cualquier hora",
    stage: 1,
    product: "quickturno",
    keywords: ["whatsapp", "mensaje", "chat", "contestar", "responder", "escriben", "inbox", "instagram", "facebook"],
    integrations: ["WhatsApp"],
  },
  {
    id: "citas",
    pain: "Agenda manual y citas perdidas",
    module: "Agenda en línea con recordatorios",
    step: "El cliente elige horario y recibe confirmación un día antes",
    stage: 1,
    product: "quickturno",
    keywords: ["cita", "agenda", "agendar", "turno", "barberia", "barber", "clinica", "consultorio", "dentista", "dental", "spa", "salon", "estetica", "manicure", "veterinaria", "psicolog", "terapia", "no llegan", "no asisten", "cancelan"],
    integrations: ["WhatsApp"],
  },
  {
    id: "reservas",
    pain: "Reservas repartidas entre chats, llamadas y hojas de cálculo",
    module: "Reservas y calendario de salidas",
    step: "Cada reserva se vuelve una salida en el calendario",
    stage: 1,
    product: "fleetnautic",
    keywords: ["reserva", "renta", "rentamos", "tour", "charter", "excursion", "salida", "pesca", "snorkel", "paseo", "booking"],
  },
  {
    id: "flota-nautica",
    pain: "Barcos y tripulación coordinados a mano",
    module: "Flota y tripulación",
    step: "Se asigna barco y tripulación, con su disponibilidad al día",
    stage: 2,
    product: "fleetnautic",
    keywords: ["yate", "barco", "lancha", "embarcacion", "catamaran", "velero", "tripulacion", "capitan", "marinero", "marina", "nautic"],
  },
  {
    id: "transporte",
    pain: "No se sabe cuánto deja cada viaje",
    module: "Viajes con utilidad por viaje, unidad y operador",
    step: "Cada viaje junta su ingreso y sus gastos solo",
    stage: 2,
    product: "tractio",
    keywords: ["camion", "trailer", "tractocamion", "tracto", "flete", "viaje", "ruta", "operador", "chofer", "carga", "logistica", "unidades", "transporte", "autotransporte", "pipa"],
  },
  {
    id: "gastos",
    pain: "Tickets de gasto en papel que se pierden",
    module: "Gastos capturados con una foto",
    step: "El operador fotografía el ticket y el sistema lee monto y categoría",
    stage: 3,
    product: "tractio",
    keywords: ["ticket", "diesel", "gasolina", "combustible", "caseta", "viatico", "gasto", "comprobante"],
  },
  {
    id: "asistencia",
    pain: "Asistencia en listas o checadores que no cuadran",
    module: "Checador con huella, RFID, cámara o celular",
    step: "Cada entrada queda registrada y verificada, también en campo",
    stage: 2,
    product: "xayac",
    keywords: ["asistencia", "checar", "checador", "entrada", "retardo", "falta", "horario", "personal", "empleados", "trabajadores", "obra", "cuadrilla", "sucursal", "lista"],
    integrations: ["Huella y RFID", "Geolocalización"],
  },
  {
    id: "nomina",
    pain: "Nómina armada a mano a partir de las horas",
    module: "Horas directo a nómina",
    step: "Las horas trabajadas pasan a la nómina sin capturar nada",
    stage: 3,
    product: "xayac",
    keywords: ["nomina", "sueldo", "salario", "horas extra", "pago a empleados", "pagar a los trabajadores", "raya"],
  },
  {
    id: "compras",
    pain: "Compras por correo o chat, sin orden ni autorización",
    module: "Requisiciones y órdenes de compra con autorización",
    step: "La requisición se autoriza y se vuelve orden de compra",
    stage: 2,
    product: "procura",
    keywords: ["compra", "requisicion", "proveedor", "orden de compra", "cotizacion", "autoriza", "adquisicion"],
  },
  {
    id: "facturas",
    pain: "Facturas que se pierden o no cuadran con el banco",
    module: "Facturas CFDI conciliadas con pagos",
    step: "Cada factura del SAT queda ligada a su pago y a su operación",
    stage: 3,
    product: "procura",
    keywords: ["factura", "cfdi", "sat", "xml", "conciliar", "concilia", "contador", "banco", "estado de cuenta", "fiscal"],
    integrations: ["CFDI del SAT", "Bancos"],
  },
  {
    id: "cobros",
    pain: "Cobros y anticipos que se persiguen a mano",
    module: "Links de pago y anticipos",
    step: "El cliente paga su anticipo con tarjeta y el horario queda apartado",
    stage: 3,
    product: "quickturno",
    keywords: ["cobro", "cobrar", "anticipo", "deposito", "tarjeta", "link de pago", "pagan", "transferencia", "adeudo"],
    integrations: ["Pagos con tarjeta"],
  },
  {
    id: "dolares",
    pain: "Operación en pesos y dólares",
    module: "Precios, cobros y reportes en MXN y USD",
    step: "Todo se registra en pesos y dólares, con su tipo de cambio",
    stage: 3,
    product: "fleetnautic",
    keywords: ["dolar", "usd", "turista", "extranjero", "tipo de cambio", "moneda"],
    integrations: ["Pesos y dólares"],
  },
  {
    id: "mantenimiento",
    pain: "Mantenimiento que se acuerda cuando algo ya falló",
    module: "Mantenimiento preventivo y órdenes de servicio",
    step: "Si hay daño o toca servicio, la orden se crea sola",
    stage: 2,
    product: "tractio",
    keywords: ["mantenimiento", "orden de servicio", "taller", "reparacion", "refaccion", "llanta", "motor", "inspeccion", "checklist"],
  },
  {
    id: "inventario",
    pain: "Inventario que no cuadra",
    module: "Inventario con entradas y salidas al momento",
    step: "Cada entrada y salida del almacén se registra al momento",
    stage: 2,
    product: "medida",
    keywords: ["inventario", "almacen", "stock", "existencia", "bodega", "mercancia", "material"],
  },
  {
    id: "clientes",
    pain: "Prospectos y clientes sin seguimiento",
    module: "Seguimiento de clientes y cotizaciones",
    step: "Cada prospecto tiene su historial, su cotización y su siguiente paso",
    stage: 1,
    product: "medida",
    keywords: ["prospecto", "ventas", "vender", "seguimiento", "cotizar", "crm", "clientes nuevos", "leads"],
  },
  {
    id: "reportes",
    pain: "Números armados a mano, en papel o Excel",
    module: "Panel de reportes en tiempo real",
    step: "Ves ingresos, gastos y utilidad al día, sin armar reportes",
    stage: 4,
    product: "medida",
    shared: true,
    keywords: ["excel", "hoja de calculo", "reporte", "numeros", "utilidad", "rentabilidad", "ganancia", "dashboard", "control", "papel", "libreta", "a mano"],
  },
];

/** Ejemplos para empezar con un clic */
export const presets = [
  {
    label: "Renta de yates y tours",
    hint: "Reservas · Flota",
    icon: "boat" as const,
    color: "#2dd4bf",
    text: "Rentamos yates y tours de pesca en Los Cabos. Las reservas llegan por WhatsApp y las anotamos en Excel, y cobramos en pesos y dólares.",
  },
  {
    label: "Transporte de carga",
    hint: "Viajes · Gastos",
    icon: "truck" as const,
    color: "#5b93ff",
    text: "Movemos contenedores del puerto de Manzanillo con 15 tractocamiones. No sabemos cuánto deja cada viaje y los operadores entregan los tickets de diésel y casetas en papel.",
  },
  {
    label: "Barbería o clínica",
    hint: "Citas · WhatsApp",
    icon: "scissors" as const,
    color: "#a78bfa",
    text: "Tengo una barbería. Los clientes escriben por WhatsApp para agendar, tardo en contestar y a veces no llegan a su cita.",
  },
  {
    label: "Constructora",
    hint: "Asistencia · Nómina",
    icon: "helmet" as const,
    color: "#ff4d5e",
    text: "Tenemos personal en varias obras y llevamos la asistencia en listas de papel para después armar la nómina.",
  },
  {
    label: "Compras y almacén",
    hint: "Compras · Facturas",
    icon: "box" as const,
    color: "#f59e0b",
    text: "Las requisiciones llegan por correo, perdemos facturas de proveedores y el inventario del almacén no cuadra.",
  },
];
