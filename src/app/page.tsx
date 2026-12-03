import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Motion } from "@/components/Motion";
import { Split } from "@/components/Split";
import { HeroShowcase } from "@/components/HeroShowcase";
import { ChatDemo } from "@/components/ChatDemo";
import { XayacSpin } from "@/components/XayacSpin";
import { Rail } from "@/components/Rail";
import { InfoCard } from "@/components/InfoCard";
import { Ecosystem } from "@/components/Ecosystem";
import { EvolveArt, TractioArt } from "@/components/Art";

/* ─────────────────────────── Contenido ─────────────────────────── */

type Product = {
  name: string;
  href: string;
  url: string;
  thumb: string;
  /** Logo en lugar de foto en la miniatura */
  logo?: boolean;
  /** Foto de producto recortada: se muestra completa sobre un brillo del color de la marca */
  contain?: boolean;
  /** Ilustración en lugar de foto (para productos sin foto real) */
  art?: "tractio";
  accent: string;
  /** Relleno de botón con texto blanco ≥ 4.5:1 */
  button: string;
  line: string;
  ideal: string;
  isNew?: boolean;
};

const family: Product[] = [
  {
    name: "FleetNautic",
    href: "#fleetnautic",
    url: "https://www.fleetnautic.com",
    thumb: "/assets/fleetnautic/portada.jpg",
    accent: "#14b8a6",
    button: "#0f766e",
    line: "Reservas, flota, tripulación y finanzas en un solo sistema.",
    ideal: "Operadoras de yates, tours y renta de embarcaciones.",
  },
  {
    name: "QuickTurno",
    href: "#quickturno",
    url: "https://www.quickturno.app",
    thumb: "/assets/qt-logo.svg",
    logo: true,
    accent: "#7c3aed",
    button: "#7c3aed",
    line: "Recepcionista por WhatsApp que agenda, cobra y recuerda.",
    ideal: "Barberías, consultorios, spas y restaurantes.",
  },
  {
    name: "Xayac",
    href: "#xayac",
    url: "https://www.xayac.com",
    thumb: "/assets/xayac/checador-penumbra.webp",
    contain: true,
    accent: "#ff4d5e",
    button: "#d1132a",
    line: "Checador con huella, RFID, cámara y app con ubicación.",
    ideal: "Empresas con personal en oficina o en campo.",
    isNew: true,
  },
  {
    name: "Tractio",
    href: "#familia",
    url: "https://www.tractio.com.mx",
    thumb: "",
    art: "tractio",
    accent: "#3d8bff",
    button: "#0071e3",
    line: "Checklists, gastos con OCR y la utilidad real de cada viaje.",
    ideal: "Transportistas y flotillas de carga.",
  },
  {
    name: "Procura",
    href: "#familia",
    url: "https://www.procuraos.app",
    thumb: "/assets/procura-icon.svg",
    logo: true,
    accent: "#f59e0b",
    button: "#0071e3",
    line: "De la requisición al pago, con facturas del SAT conciliadas.",
    ideal: "Áreas de compras, finanzas y almacén.",
  },
  {
    name: "Papillon ERP",
    href: "#familia",
    url: "https://www.papillonyachts.com",
    thumb: "/assets/papillon-icon-white.svg",
    logo: true,
    accent: "#94a3b8",
    button: "#0071e3",
    line: "El sistema con el que Papillon Yachts opera su día a día.",
    ideal: "Caso de estudio: Papillon Yachts, Los Cabos.",
  },
  {
    name: "Cabo Rico",
    href: "#familia",
    url: "https://www.caboricotours.com",
    thumb: "/assets/work-caborico-hero.jpg",
    accent: "#eab308",
    button: "#0071e3",
    line: "Concierge digital para viajes de lujo a la medida.",
    ideal: "Turismo premium en Los Cabos.",
  },
];

const fleetShots = [
  { src: "/assets/fleetnautic/erp-flota.jpg", label: "Flota", text: "Cada embarcación, su estado y su rentabilidad." },
  { src: "/assets/fleetnautic/erp-calendario.jpg", label: "Calendario", text: "Todas las salidas del día en una sola vista." },
  { src: "/assets/fleetnautic/erp-reportes.jpg", label: "Reportes", text: "Ingresos en pesos y dólares, al momento." },
];

const qtPoints = [
  ["Contesta al instante.", "Aunque te escriban a las 11 de la noche."],
  ["Cobra anticipos.", "Manda el link de pago y aparta el horario."],
  ["Confirma un día antes.", "Menos citas perdidas, sin que muevas un dedo."],
];

const services: { title: string; body: string; icon: React.ReactNode }[] = [
  { title: "Sistemas de negocio", body: "ERP, CRM y plataformas que conectan ventas, operación y finanzas.", icon: <path d="M4 6h16M4 12h16M4 18h10" /> },
  {
    title: "Reservas y pagos",
    body: "Agenda, reservas y cobros pensados en cómo compran tus clientes.",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="3" />
        <path d="M3 10h18M8 3v4M16 3v4" />
      </>
    ),
  },
  { title: "Automatización", body: "WhatsApp, integraciones y procesos que hoy alguien hace a mano.", icon: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" /> },
  { title: "Paneles y reportes", body: "Indicadores claros para decidir con datos, no con corazonadas.", icon: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /> },
  {
    title: "Apps y hardware",
    body: "Apps para equipos en campo y kioskos como Xayac, de punta a punta.",
    icon: (
      <>
        <rect x="6" y="2" width="12" height="20" rx="3" />
        <path d="M11 18h2" />
      </>
    ),
  },
  { title: "Modernización y nube", body: "Migramos sistemas viejos e instalamos infraestructura que escala.", icon: <path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19.5 10 4 4 0 0 1 18 18H7Z" /> },
];

const process = [
  {
    label: "Entendemos",
    title: "Primero entendemos tu operación.",
    image: "/assets/fleetnautic/erp-reportes.jpg",
    details: [
      { lead: "Vamos a donde pasa el trabajo.", body: "Vemos cómo opera tu equipo hoy, con qué herramientas y dónde se pierde tiempo o dinero." },
      { lead: "Priorizamos lo que más pesa.", body: "Empezamos por el proceso que más impacto tiene en tu negocio, no por el más fácil." },
    ],
  },
  {
    label: "Diseñamos",
    title: "Diseñamos antes de programar.",
    image: "/assets/how-build.jpg",
    details: [
      { lead: "Flujos y pantallas claras.", body: "Convertimos tus procesos en flujos, pantallas, datos e integraciones que tu equipo entiende." },
      { lead: "Lo validas antes de construir.", body: "Revisas el diseño con nosotros y ajustamos antes de escribir una línea de código." },
    ],
  },
  {
    label: "Construimos",
    title: "Avances que puedes usar cada semana.",
    image: "/assets/how-deploy.jpg",
    details: [
      { lead: "Entregas semanales.", body: "Desde la primera semana ves partes del sistema funcionando, no una sorpresa al final." },
      { lead: "A producción, con tu equipo.", body: "Lanzamos por etapas y acompañamos a tu equipo mientras adopta el sistema." },
    ],
  },
  {
    label: "Integraciones",
    title: "Se conecta con lo que ya usas.",
    image: "/assets/fleetnautic/erp-flota.jpg",
    details: [
      { lead: "Facturación CFDI del SAT.", body: "Emisión, recepción y conciliación de facturas." },
      { lead: "WhatsApp, pagos y bancos.", body: "Mensajes, cobros con tarjeta y conciliación bancaria en el mismo flujo." },
      { lead: "Pesos y dólares.", body: "Operación y reportes en las dos monedas." },
    ],
  },
  {
    label: "Evolucionamos",
    title: "Y seguimos después del lanzamiento.",
    image: "",
    art: true,
    details: [
      { lead: "Medimos y mejoramos.", body: "Revisamos cómo se usa el sistema y agregamos lo que tu operación vaya necesitando." },
      { lead: "Infraestructura en la nube.", body: "Respaldos e infraestructura que crece contigo." },
    ],
  },
];

const reasons: { label: string; title: string; body: string; icon: React.ReactNode }[] = [
  {
    label: "Experiencia",
    title: "Operamos nuestros propios productos.",
    body: "Sabemos lo que pasa después del lanzamiento porque operamos nuestro propio software todos los días.",
    icon: <path d="M12 3 3 8l9 5 9-5-9-5ZM3 13l9 5 9-5M3 18l9 5 9-5" />,
  },
  {
    label: "Caso real",
    title: "Un ERP completo para Papillon Yachts.",
    body: "Su flota, sus salidas y sus reportes viven en un sistema que construimos con su equipo.",
    icon: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </>
    ),
  },
  {
    label: "Trato directo",
    title: "Hablas con quien construye.",
    body: "Sin intermediarios: tratas directo con los ingenieros que escriben el código.",
    icon: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />,
  },
  {
    label: "Ritmo",
    title: "Avances cada semana.",
    body: "Ves el sistema funcionando desde la primera semana.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  },
  {
    label: "Hecho para México",
    title: "SAT, pesos, dólares y WhatsApp.",
    body: "Lo que tu operación necesita en México, desde el primer día.",
    icon: (
      <>
        <path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  },
];

// TODO: agregar el rol de cada integrante.
const team = ["Axel Leonardo Sandoval Heredia", "Jose Luis De Los Santos Sandoval", "Victor Manuel Aguirre"];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Pacífico",
  url: "https://www.somospacifico.tech",
  logo: "https://www.somospacifico.tech/brand/logo-mark.png",
  email: "contacto@somospacifico.tech",
  description: "Empresa de software en Los Cabos, creadora de FleetNautic, QuickTurno, Xayac, Tractio y Procura.",
  address: { "@type": "PostalAddress", addressLocality: "Los Cabos", addressRegion: "BCS", addressCountry: "MX" },
};

/* ─────────────────────────── Piezas ─────────────────────────── */

function Ext({ href, children, color }: { href: string; children: React.ReactNode; color: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="inline-block whitespace-nowrap rounded-full px-5 py-2.5 text-[15px] font-medium text-white transition hover:brightness-110"
      style={{ background: color }}
    >
      {children}
    </a>
  );
}

function More({ href, children, color, external }: { href: string; children: React.ReactNode; color?: string; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      className="group inline-flex items-center gap-1 whitespace-nowrap text-[15px] text-sky hover:underline hover:underline-offset-4"
      style={color ? { color } : undefined}
    >
      {children}
      <span aria-hidden className="transition group-hover:translate-x-0.5">›</span>
    </a>
  );
}

/** Titular de sección al estilo apple.com: a la izquierda, con un enlace opcional a la derecha */
function Head({ id, title, sub, link }: { id: string; title: React.ReactNode; sub?: string; link?: React.ReactNode }) {
  return (
    <div className="wrap flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <h2 id={id} className="display t-section" data-fade>
          {title}
        </h2>
        {sub ? (
          <p className="t-sub mt-4 max-w-2xl text-haze" data-fade>
            {sub}
          </p>
        ) : null}
      </div>
      {link ? <div className="shrink-0 md:pb-2">{link}</div> : null}
    </div>
  );
}

function Thumb({ p, size }: { p: Product; size: "sm" | "lg" }) {
  const box = size === "sm" ? "h-14 w-14 rounded-2xl" : "h-full w-full";
  return (
    <span className={`relative block overflow-hidden bg-[#16171b] ${box}`}>
      {p.art === "tractio" ? (
        <TractioArt compact />
      ) : p.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.thumb} alt="" className="absolute inset-0 m-auto h-1/2 w-1/2 object-contain" />
      ) : (
        <>
          {p.contain ? (
            <span aria-hidden className="absolute inset-0" style={{ background: `radial-gradient(60% 55% at 50% 55%, ${p.accent}55, transparent 70%)` }} />
          ) : null}
          <Image
            src={p.thumb}
            alt=""
            fill
            sizes={size === "sm" ? "56px" : "340px"}
            className={p.contain ? "object-contain p-[8%]" : "object-cover"}
          />
        </>
      )}
    </span>
  );
}

/* ─────────────────────────── Página ─────────────────────────── */

export default function Home() {
  return (
    <div id="top" className="overflow-x-clip bg-ink text-mist">
      <a
        href="#contenido"
        className="sr-only z-[60] rounded-full bg-mist px-5 py-3 text-sm text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Saltar al contenido
      </a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Motion />
      <Header />
      <main id="contenido">
        {/* ───────── Hero ───────── */}
        <section className="relative isolate overflow-hidden pb-24 pt-28 sm:pb-32 sm:pt-32" aria-labelledby="hero-t">
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 -z-10 h-[800px] bg-[radial-gradient(55%_45%_at_50%_0%,rgba(61,139,255,0.18)_0%,rgba(61,139,255,0.04)_45%,transparent_75%)]"
          />

          {/* Tira de productos, como la de apple.com/iphone */}
          <nav aria-label="Nuestros productos" className="hero-fade" style={{ animationDelay: "0.05s" }}>
            <ul className="carousel flex gap-6 overflow-x-auto pb-2 sm:gap-9 [&>li:first-child]:ml-auto [&>li:last-child]:mr-auto">
              {family.map((p) => (
                <li key={p.name} className="shrink-0">
                  <a href={p.href} className="group flex w-[72px] flex-col items-center gap-2 text-center">
                    <span className="transition duration-300 group-hover:-translate-y-0.5">
                      <Thumb p={p} size="sm" />
                    </span>
                    <span className="text-xs text-mist/80 group-hover:text-mist">{p.name}</span>
                    {p.isNew ? <span className="-mt-1.5 text-[10px] font-semibold" style={{ color: p.accent }}>Nuevo</span> : null}
                  </a>
                </li>
              ))}
              <li className="shrink-0">
                <a href="#familia" className="group flex w-[72px] flex-col items-center gap-2 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#16171b] text-xl text-mist/70 transition group-hover:-translate-y-0.5 group-hover:text-mist">
                    ⇄
                  </span>
                  <span className="text-xs text-mist/80 group-hover:text-mist">Comparar</span>
                </a>
              </li>
            </ul>
          </nav>

          <div className="wrap mt-16 text-center sm:mt-20">
            <h1 id="hero-t" className="display t-hero mx-auto">
              <Split parts={["Hacemos el software"]} heroIndexStart={0} />
              <br />
              <Split parts={["que opera", { t: "negocios reales.", accent: true }]} heroIndexStart={3} />
            </h1>
            <p className="hero-fade t-sub mx-auto mt-6 max-w-2xl text-haze" style={{ animationDelay: "0.55s" }}>
              Somos el equipo detrás de FleetNautic, QuickTurno y Xayac. Creamos
              productos y sistemas a la medida desde Los Cabos.
            </p>
            <div className="hero-fade mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4" style={{ animationDelay: "0.7s" }}>
              <a href="#contacto" className="rounded-full bg-action px-6 py-3 text-[17px] font-medium text-white transition hover:bg-[#0077ed]">
                Agenda una llamada
              </a>
              <More href="#familia">Conoce los productos</More>
            </div>
            <div className="hero-fade mt-14 sm:mt-16" style={{ animationDelay: "0.85s" }}>
              <HeroShowcase />
            </div>
          </div>
        </section>

        {/* ───────── FleetNautic ───────── */}
        <section id="fleetnautic" className="scroll-mt-20" aria-labelledby="fleet-t">
          <div className="wrap">
            <div className="relative isolate overflow-hidden rounded-[32px]" data-fade>
              <Image src="/assets/fleetnautic/portada.jpg" alt="Embarcación de pesca deportiva navegando al atardecer" fill sizes="(min-width: 1296px) 1200px, 100vw" className="-z-10 object-cover" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/45 to-black/10" />
              <div className="flex min-h-[560px] flex-col justify-end p-8 sm:min-h-[640px] sm:p-14">
                <p className="label text-[#2dd4bf]">FleetNautic</p>
                <h2 id="fleet-t" className="display mt-3 max-w-[14ch] text-[clamp(2.5rem,5.5vw,4.75rem)]">
                  Tu operación náutica, bajo control.
                </h2>
                <p className="t-sub mt-4 max-w-lg text-mist/85">Reservas, flota, tripulación y finanzas en pesos y dólares, en un solo sistema.</p>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Ext href="https://www.fleetnautic.com" color="#0f766e">
                    Más información
                  </Ext>
                  <More href="#contacto" color="#5eead4">
                    Agenda una demostración
                  </More>
                </div>
              </div>
            </div>
            <ul className="mt-5 grid gap-5 md:grid-cols-3">
              {fleetShots.map((s) => (
                <li key={s.label} className="overflow-hidden rounded-[24px] bg-card" data-fade>
                  <div className="relative aspect-[4/3]">
                    <Image src={s.src} alt={`FleetNautic: ${s.label.toLowerCase()} en uso`} fill sizes="(min-width: 768px) 400px, 100vw" className="object-cover" />
                  </div>
                  <div className="p-6">
                    <p className="text-sm font-semibold text-[#2dd4bf]">{s.label}</p>
                    <p className="mt-1 text-[17px] text-mist/85">{s.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────── QuickTurno ───────── */}
        <section id="quickturno" className="scroll-mt-20 py-5" aria-labelledby="qt-t">
          <div className="wrap">
            <div className="relative isolate overflow-hidden rounded-[32px] bg-[#0c0a14] p-8 ring-1 ring-[#7c3aed]/20 sm:p-14">
              <div aria-hidden className="absolute -left-40 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-[#7c3aed]/25 blur-[120px]" />
              <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
                <div>
                  <p className="label text-[#a78bfa]">QuickTurno</p>
                  <h2 id="qt-t" className="display mt-3 text-[clamp(2.5rem,5vw,4.25rem)]">
                    Tu WhatsApp contesta y agenda solo.
                  </h2>
                  <p className="t-sub mt-4 max-w-md text-mist/80">Una recepcionista que trabaja las 24 horas. Elige un giro y mírala atender.</p>
                  <ul className="mt-8 space-y-4">
                    {qtPoints.map(([a, b]) => (
                      <li key={a} className="flex gap-3 text-[17px] text-haze">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#a78bfa]" />
                        <span>
                          <strong className="font-semibold text-mist">{a}</strong> {b}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Ext href="https://www.quickturno.app" color="#7c3aed">
                      Más información
                    </Ext>
                    <More href="#contacto" color="#c4b5fd">
                      Agenda una demostración
                    </More>
                  </div>
                </div>
                <ChatDemo />
              </div>
            </div>
          </div>
        </section>

        {/* ───────── Xayac ───────── */}
        <section id="xayac" aria-label="Xayac" className="mt-24 bg-black sm:mt-32">
          <XayacSpin />
        </section>

        {/* ───────── Conoce la familia ───────── */}
        <section id="familia" className="scroll-mt-16 py-28 sm:py-36" aria-labelledby="familia-t">
          <Head id="familia-t" title="Conoce la familia." link={<More href="#contacto">¿Cuál es para ti? Te ayudamos</More>} />
          <div className="mt-12" data-fade>
            <Rail label="Productos de Pacífico">
              {family.map((p) => (
                <li key={p.name} className="w-[78vw] shrink-0 snap-start sm:w-[320px]">
                  <article className="flex h-full flex-col rounded-[28px] bg-card p-3">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[22px]">
                      <Thumb p={p} size="lg" />
                    </div>
                    <div className="flex flex-1 flex-col px-5 pb-6 pt-6">
                      <span className="h-1 w-8 rounded-full" style={{ background: p.accent }} aria-hidden />
                      {p.isNew ? (
                        <p className="mt-4 text-xs font-semibold" style={{ color: p.accent }}>
                          Nuevo
                        </p>
                      ) : null}
                      <h3 className={`${p.isNew ? "mt-1" : "mt-4"} text-[26px] font-semibold tracking-[-0.02em]`}>{p.name}</h3>
                      <p className="mt-2 text-[17px] leading-snug text-mist/85">{p.line}</p>
                      <p className="mt-4 text-sm leading-relaxed text-haze">
                        <span className="text-mist/70">Ideal para:</span> {p.ideal}
                      </p>
                      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-7">
                        <Ext href={p.url} color={p.button}>
                          Más información
                        </Ext>
                        <More href="#contacto">Demo</More>
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </Rail>
          </div>
        </section>

        {/* ───────── Todo se conecta ───────── */}
        <section className="pb-28 sm:pb-36" aria-labelledby="conecta-t">
          <Head
            id="conecta-t"
            title={<>Todo se conecta. <span className="text-haze">Tu operación, en un solo flujo.</span></>}
          />
          <div className="wrap mt-12" data-fade>
            <Ecosystem />
          </div>
        </section>

        {/* ───────── Soluciones ───────── */}
        <section id="servicios" className="border-t border-white/[0.07] py-28 sm:py-36" aria-labelledby="servicios-t">
          <Head
            id="servicios-t"
            title={<>Soluciones a la medida. <span className="text-haze">Si tu operación lo necesita, lo construimos.</span></>}
          />
          <div className="wrap mt-12">
            <div className="grid gap-px overflow-hidden rounded-[28px] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <div key={s.title} className="bg-ink p-8 sm:p-10" data-fade>
                  <svg viewBox="0 0 24 24" className="h-7 w-7 text-sky" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    {s.icon}
                  </svg>
                  <h3 className="mt-6 text-xl font-semibold tracking-[-0.015em]">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-haze">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── Cómo trabajamos ───────── */}
        <section id="proceso" className="scroll-mt-16 pb-28 sm:pb-36" aria-labelledby="proceso-t">
          <Head id="proceso-t" title="Descubre cómo trabajamos." />
          <div className="mt-12" data-fade>
            <Rail label="Cómo trabajamos">
              {process.map((p) => (
                <InfoCard key={p.label} label={p.label} title={p.title} image={p.image} art={"art" in p ? <EvolveArt /> : undefined} details={p.details} />
              ))}
            </Rail>
          </div>
        </section>

        {/* ───────── Por qué Pacífico ───────── */}
        <section className="border-t border-white/[0.07] py-28 sm:py-36" aria-labelledby="porque-t">
          <Head id="porque-t" title={<>Por qué Pacífico es la mejor forma de <span className="text-haze">construir tu software.</span></>} />
          <div className="mt-12" data-fade>
            <Rail label="Por qué Pacífico">
              {reasons.map((r) => (
                <li key={r.title} className="w-[78vw] shrink-0 snap-start sm:w-[330px]">
                  <div className="flex h-full min-h-[280px] flex-col rounded-[28px] bg-card p-8">
                    <svg viewBox="0 0 24 24" className="h-8 w-8 text-sky" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      {r.icon}
                    </svg>
                    <p className="mt-6 text-xs font-semibold text-haze">{r.label}</p>
                    <h3 className="mt-1 text-[24px] font-semibold leading-tight tracking-[-0.02em]">{r.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-haze">{r.body}</p>
                  </div>
                </li>
              ))}
            </Rail>
          </div>
        </section>

        {/* ───────── Nosotros ───────── */}
        <section id="nosotros" className="pb-28 sm:pb-36" aria-labelledby="nosotros-t">
          <div className="wrap">
            <div className="relative isolate overflow-hidden rounded-[32px]" data-fade>
              {/* Trabajo real, no fotos de archivo: lo que construimos, funcionando en casa de nuestros clientes */}
              <div className="grid aspect-[4/5] grid-cols-2 grid-rows-2 gap-1 sm:aspect-[21/9] sm:grid-cols-3 sm:grid-rows-1">
                {[
                  { src: "/assets/fleetnautic/erp-calendario.jpg", alt: "Calendario de salidas en la pantalla de una operadora" },
                  { src: "/assets/how-deploy.jpg", alt: "Kiosko Xayac instalado en una oficina" },
                  { src: "/assets/fleetnautic/erp-reportes.jpg", alt: "Reportes de ingresos en una laptop" },
                ].map((ph, k) => (
                  <div key={ph.src} className={`relative ${k === 0 ? "col-span-2 sm:col-span-1" : ""}`}>
                    <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 640px) 400px, 100vw" className="object-cover" />
                  </div>
                ))}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8 sm:p-14">
                <p className="label text-sky">Nosotros</p>
                <h2 id="nosotros-t" className="display t-section mt-3 max-w-[16ch]">
                  Un equipo pequeño. Resultados grandes.
                </h2>
                <p className="t-sub mt-4 max-w-2xl text-mist/80">
                  Nacimos en Los Cabos construyendo software para negocios que no pueden
                  detenerse. Operamos nuestros propios productos, así que pensamos como dueños.
                </p>
              </div>
            </div>
            <ul className="mt-5 grid gap-5 md:grid-cols-3">
              {team.map((name) => {
                const initials = name
                  .split(" ")
                  .filter((w) => w.length > 2)
                  .slice(0, 2)
                  .map((w) => w[0])
                  .join("");
                return (
                  <li key={name} className="flex items-center gap-4 rounded-[24px] bg-card p-5" data-fade>
                    <span aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sky/15 text-sm font-semibold text-sky">
                      {initials}
                    </span>
                    <span>
                      <span className="block text-[17px] font-medium leading-snug">{name}</span>
                      <span className="block text-sm text-haze">Equipo Pacífico</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ───────── Contacto ───────── */}
        <section id="contacto" className="pb-28 sm:pb-36" aria-labelledby="contacto-t">
          <div className="wrap">
            <div className="relative isolate overflow-hidden rounded-[36px] bg-card px-6 py-24 text-center sm:py-32">
              <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_50%_100%,rgba(61,139,255,0.28)_0%,transparent_70%)]" />
              <h2 id="contacto-t" className="display t-section mx-auto max-w-[16ch]" data-fade>
                Hablemos de tu operación.
              </h2>
              <p className="t-sub mx-auto mt-5 max-w-xl text-haze" data-fade>
                Cuéntanos cómo funciona tu negocio y qué te está frenando. Te proponemos el
                sistema que necesitas.
              </p>
              <div className="mt-10 flex flex-col items-center gap-5" data-fade>
                <a
                  href="mailto:contacto@somospacifico.tech"
                  className="rounded-full bg-action px-8 py-3.5 text-[17px] font-medium text-white transition hover:bg-[#0077ed]"
                >
                  Escríbenos
                </a>
                <a href="mailto:contacto@somospacifico.tech" className="text-[15px] text-haze transition hover:text-mist">
                  contacto@somospacifico.tech
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
