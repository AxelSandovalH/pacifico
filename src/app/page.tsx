import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Motion } from "@/components/Motion";
import { Split } from "@/components/Split";
import { ProductLineup } from "@/components/ProductLineup";
import { HeroLive } from "@/components/HeroLive";
import { ChatDemo } from "@/components/ChatDemo";
import { XayacKiosk } from "@/components/XayacKiosk";
import { ProcessScroll } from "@/components/ProcessScroll";
import { InfoCard } from "@/components/InfoCard";
import { Ecosystem } from "@/components/Ecosystem";
import { EvolveArt, HubArt, MapArt, WeeksArt, WireArt } from "@/components/Art";

/* ─────────────────────────── Contenido ─────────────────────────── */

type Product = {
  name: string;
  href: string;
  url: string;
  thumb: string;
  /** Logo en lugar de foto en la miniatura */
  logo?: boolean;
  accent: string;
  line: string;
  ideal: string;
};

const family: Product[] = [
  {
    name: "Procura",
    href: "#familia",
    url: "https://www.procuraos.app",
    thumb: "/assets/procura-icon.svg",
    logo: true,
    accent: "#f59e0b",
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
    line: "El sistema con el que Papillon Yachts opera su día a día.",
    ideal: "Caso de estudio: Papillon Yachts, Los Cabos.",
  },
  {
    name: "Cabo Rico",
    href: "#familia",
    url: "https://www.caboricotours.com",
    thumb: "/assets/work-caborico-hero.jpg",
    accent: "#eab308",
    line: "Concierge digital para viajes de lujo a la medida.",
    ideal: "Turismo premium en Los Cabos.",
  },
];

const tractioShots = [
  { src: "/assets/tractio/carretera-trailer.jpg", alt: "Tráileres circulando por una autopista", label: "Rentabilidad", text: "La utilidad por viaje, por unidad y por operador, sin armar cuentas a mano." },
  { src: "/assets/tractio/inspeccion-cabina.jpg", alt: "Operador revisando la cabina de su tractocamión", label: "Inspección", text: "Checklist con fotos al regreso. Si hay daño, la orden de servicio se crea sola." },
  { src: "/assets/tractio/gasolinera-camion.jpg", alt: "Tractocamión cargando combustible en una gasolinera", label: "Gastos", text: "El operador fotografía el ticket y el sistema lee monto, fecha y categoría." },
];

const fleetShots = [
  { src: "/assets/nautica/marina-aerea.jpg", alt: "Vista aérea de una marina con yates atracados", label: "Flota", text: "Cada embarcación, su estado y su rentabilidad." },
  { src: "/assets/nautica/bahia-cabo.jpg", alt: "Barcos saliendo en la bahía de Cabo San Lucas", label: "Calendario", text: "Todas las salidas del día en una sola vista." },
  { src: "/assets/nautica/canas-estela.jpg", alt: "Cañas de pesca en la popa de un yate en movimiento", label: "Reportes", text: "Ingresos en pesos y dólares, al momento." },
];

const qtPoints = [
  ["Contesta al instante.", "Aunque te escriban a las 11 de la noche."],
  ["Cobra anticipos.", "Manda el link de pago y aparta el horario."],
  ["Confirma un día antes.", "Menos citas perdidas, sin que muevas un dedo."],
];

const services = ["Sistemas de negocio", "Reservas y pagos", "Automatización con WhatsApp", "Paneles y reportes", "Apps y kioskos", "Modernización y nube"];

const process = [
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

const reasons = [
  { title: "Operamos nuestros propios productos.", body: "Sabemos lo que pasa después del lanzamiento porque usamos y mantenemos nuestro software todos los días." },
  { title: "Hablas con quien lo construye.", body: "Sin intermediarios: tratas directo con los ingenieros que escriben el código." },
  { title: "Hecho para México.", body: "Facturas del SAT, pesos y dólares, y WhatsApp desde el primer día." },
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

function Thumb({ p }: { p: Product }) {
  return (
    <span className="relative block h-full w-full overflow-hidden bg-[#16171b]">
      {p.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.thumb} alt="" className="absolute inset-0 m-auto h-1/2 w-1/2 object-contain" />
      ) : (
        <Image src={p.thumb} alt="" fill sizes="(min-width: 768px) 380px, 100vw" className="object-cover" />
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
        <section className="relative isolate flex min-h-[100svh] items-center overflow-x-clip pb-20 pt-28" aria-labelledby="hero-t">
          <div aria-hidden className="aurora absolute inset-0 -z-10 overflow-hidden opacity-70">
            <span className="left-[18%] top-[-8%] h-[420px] w-[420px] bg-[#0457ea]/40" />
            <span className="left-[48%] top-[4%] h-[360px] w-[360px] bg-[#7c3aed]/30 [animation-delay:-6s]" />
            <span className="left-[62%] top-[-12%] h-[320px] w-[320px] bg-[#14b8a6]/25 [animation-delay:-12s]" />
            <span className="left-[30%] top-[18%] h-[260px] w-[260px] bg-[#e11d2e]/20 [animation-delay:-3s]" />
          </div>
          <div className="wrap relative text-center">
            <HeroLive />
            <div data-hero-out className="relative xl:py-16">
            <p className="hero-fade label text-haze" style={{ animationDelay: "0.05s" }}>
              Pacífico · Software hecho en Los Cabos
            </p>
            <h1 id="hero-t" className="display t-hero mx-auto mt-4 max-w-[14ch] [text-wrap:balance]">
              <Split parts={["Software que opera", { t: "negocios reales.", grad: true }]} heroIndexStart={0} />
            </h1>
            <p className="hero-fade t-sub mx-auto mt-5 max-w-[34rem] text-haze" style={{ animationDelay: "0.45s" }}>
              Creamos nuestros propios productos y sistemas a la medida para empresas que no pueden detenerse.
            </p>
            <div className="hero-fade mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4" style={{ animationDelay: "0.6s" }}>
              <a href="#contacto" className="rounded-full bg-action px-6 py-3 text-[17px] font-medium text-white transition hover:bg-[#0077ed]">
                Agenda una llamada
              </a>
              <More href="#productos">Conoce los productos</More>
            </div>
            </div>
          </div>
          <a href="#productos" aria-label="Ver los productos" className="cue absolute bottom-6 left-1/2 -ml-4 hidden h-8 w-8 items-center justify-center rounded-full text-mist/70 ring-1 ring-white/15 md:flex">
            ↓
          </a>
        </section>

        {/* ───────── Productos ───────── */}
        <section id="productos" className="pb-12 pt-8 sm:pb-16 md:pt-0" aria-labelledby="productos-t">
          <ProductLineup
            head={<Head id="productos-t" title={<>Cuatro productos. <span className="text-haze">Una forma de operar.</span></>} />}
          />
        </section>

        {/* ───────── Caso real (datos del repositorio de Papillon ERP) ───────── */}
        <section className="pb-16 sm:pb-24" aria-labelledby="caso-t">
          <div className="wrap relative grid grid-cols-3 gap-x-4 gap-y-8 py-10 sm:py-12 md:grid-cols-4 md:gap-8">
            <span aria-hidden data-line className="absolute inset-x-[var(--gutter)] top-0 h-px bg-white/[0.12]" />
            <span aria-hidden data-line className="absolute inset-x-[var(--gutter)] bottom-0 h-px bg-white/[0.12]" />
            <div className="col-span-3 md:col-span-1" data-fade>
              <p className="label text-sky">Caso real</p>
              <h2 id="caso-t" className="mt-2 text-[17px] font-medium leading-snug">
                Papillon Yachts opera su flota en Los Cabos con un ERP que construimos.
              </h2>
            </div>
            {[
              [25, "+", "módulos, de reservas y mantenimiento a nómina."],
              [2400, "+", "cambios entregados desde junio de 2026."],
              [26, "", "semanas seguidas con entregas."],
            ].map(([n, suf, t]) => (
              <div key={n} data-fade>
                <p className="display text-[30px] leading-none tabular-nums sm:text-[52px]" data-count={n} data-suffix={suf}>
                  {Number(n).toLocaleString("en-US")}
                  {suf}
                </p>
                <p className="mt-3 text-[13px] leading-snug text-haze sm:text-[15px] sm:leading-relaxed">{t}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ───────── FleetNautic ───────── */}
        <section id="fleetnautic" className="scroll-mt-20" aria-labelledby="fleet-t">
          <div className="wrap">
            <div className="relative isolate overflow-hidden rounded-[28px]" data-zoom>
              <Image src="/assets/fleetnautic/portada.jpg" alt="Embarcación de pesca deportiva navegando al atardecer" fill sizes="(min-width: 1296px) 1200px, 100vw" className="-z-10 object-cover" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/45 to-black/10" />
              <div className="flex min-h-[460px] flex-col justify-end p-8 sm:min-h-[520px] sm:p-14">
                <p className="label text-[#2dd4bf]">FleetNautic</p>
                <h2 id="fleet-t" className="display t-section mt-3 max-w-[14ch]">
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
                <li key={s.label} className="overflow-hidden rounded-[20px] bg-card" data-fade>
                  <div className="relative aspect-[16/10]">
                    <Image src={s.src} alt={s.alt} fill sizes="(min-width: 768px) 400px, 100vw" className="object-cover" />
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
            <div className="relative isolate overflow-hidden rounded-[28px] bg-[#0c0a14] p-8 ring-1 ring-[#7c3aed]/20 sm:p-14">
              <div aria-hidden className="absolute -left-40 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-[#7c3aed]/25 blur-[120px]" />
              <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
                <div>
                  <p className="label text-[#a78bfa]">QuickTurno</p>
                  <h2 id="qt-t" className="display t-section mt-3">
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
                <div data-nobuild>
                  <ChatDemo />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── Xayac ───────── */}
        <section id="xayac" aria-labelledby="xayac-t" className="mt-8 bg-black sm:mt-12">
          <XayacKiosk />
        </section>

        {/* ───────── Tractio ───────── */}
        <section id="tractio" className="scroll-mt-20 pt-4 sm:pt-0" aria-labelledby="tractio-t">
          <div className="wrap">
            <div className="relative isolate overflow-hidden rounded-[28px]" data-zoom>
              <Image src="/assets/tractio/camion-atardecer.jpg" alt="Tractocamión con las luces encendidas en carretera al atardecer" fill sizes="(min-width: 1296px) 1200px, 100vw" className="-z-10 object-cover" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/50 to-black/10" />
              <div className="flex min-h-[460px] flex-col justify-end p-8 sm:min-h-[520px] sm:p-14">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/tractio/logo-full-blanco.svg" alt="Tractio" className="h-8 w-auto self-start sm:h-10" />
                <h2 id="tractio-t" className="display t-section mt-5 max-w-[14ch]">
                  Tu flota, operando como se debe.
                </h2>
                <p className="t-sub mt-4 max-w-lg text-mist/85">
                  Cada viaje junta su ingreso y sus gastos solo, y sus facturas XML quedan ligadas a él.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Ext href="https://www.tractio.com.mx" color="#0457ea">
                    Más información
                  </Ext>
                  <More href="#contacto" color="#a5c4ff">
                    Agenda una demostración
                  </More>
                </div>
              </div>
            </div>
            <ul className="mt-5 grid gap-5 md:grid-cols-3">
              {tractioShots.map((s) => (
                <li key={s.label} className="overflow-hidden rounded-[20px] bg-card" data-fade>
                  <div className="relative aspect-[16/10]">
                    <Image src={s.src} alt={s.alt} fill sizes="(min-width: 768px) 400px, 100vw" className="object-cover" />
                  </div>
                  <div className="p-6">
                    <p className="text-sm font-semibold text-[#5b93ff]">{s.label}</p>
                    <p className="mt-1 text-[17px] text-mist/85">{s.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────── Y también ───────── */}
        <section id="familia" className="scroll-mt-16 py-20 sm:py-24" aria-labelledby="familia-t">
          <Head id="familia-t" title="Y también." link={<More href="#contacto">¿Cuál es para ti? Te ayudamos</More>} />
          <ul className="wrap mt-12 grid gap-5 md:grid-cols-3">
            {family.map((p) => (
              <li key={p.name} data-fade>
                <article className="flex h-full flex-col rounded-[28px] bg-card p-3">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[20px]">
                    <Thumb p={p} />
                  </div>
                  <div className="flex flex-1 flex-col px-5 pb-6 pt-6">
                    <span className="h-1 w-8 rounded-full" style={{ background: p.accent }} aria-hidden />
                    <h3 className="t-card mt-4">{p.name}</h3>
                    <p className="mt-2 text-[17px] leading-snug text-mist/85">{p.line}</p>
                    <p className="mt-4 text-sm leading-relaxed text-haze">
                      <span className="text-mist/70">Ideal para:</span> {p.ideal}
                    </p>
                    <div className="mt-auto pt-7">
                      <More href={p.url} external>
                        Más información
                      </More>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>

        {/* ───────── Todo se conecta ───────── */}
        <section className="pb-20 sm:pb-24" aria-labelledby="conecta-t">
          <Head
            id="conecta-t"
            title={<>Todo se conecta. <span className="text-haze">Tu operación, en un solo flujo.</span></>}
          />
          <div className="wrap mt-12" data-fade data-nobuild>
            <Ecosystem />
          </div>
        </section>

        {/* ───────── Cómo trabajamos ───────── */}
        <section id="proceso" className="scroll-mt-0 border-t border-white/[0.07] pb-20 pt-6 sm:pb-24 sm:pt-10" aria-labelledby="proceso-t">
          <ProcessScroll
            head={
              <>
                <Head
                  id="proceso-t"
                  title="Cómo trabajamos."
                  sub="Además de nuestros productos, construimos sistemas a la medida. Así llevamos uno de la primera llamada a producción."
                />
                <ul className="wrap mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[15px] text-mist/80 md:[@media(max-height:800px)]:hidden" aria-label="Lo que construimos">
                  {services.map((s) => (
                    <li key={s} className="flex items-center gap-2">
                      <span aria-hidden className="h-1 w-1 rounded-full bg-sky" />
                      {s}
                    </li>
                  ))}
                </ul>
              </>
            }
          >
            {process.map((p) => (
              <InfoCard key={p.label} label={p.label} title={p.title} art={p.art} details={p.details} />
            ))}
          </ProcessScroll>
          <div className="wrap mt-14 grid gap-10 sm:mt-16 md:grid-cols-3 md:gap-8">
            {reasons.map((r) => (
              <div key={r.title} className="relative pt-6" data-fade>
                <span aria-hidden data-line className="absolute inset-x-0 top-0 h-px bg-white/15" />
                <h3 className="t-card">{r.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-haze">{r.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ───────── Nosotros ───────── */}
        <section id="nosotros" className="pb-20 sm:pb-24" aria-labelledby="nosotros-t">
          <div className="wrap">
            <div className="relative isolate overflow-hidden rounded-[28px] bg-black" data-zoom>
              {/* Los Cabos y el mar donde operan nuestros clientes (fotos de Unsplash, ver public/assets/nautica/CREDITOS.md) */}
              <div className="grid aspect-[4/3] grid-cols-2 grid-rows-2 gap-1 sm:aspect-[21/9] sm:grid-cols-3 sm:grid-rows-1">
                {[
                  { src: "/assets/nautica/arco-cabo.jpg", alt: "El Arco de Cabo San Lucas sobre agua turquesa" },
                  { src: "/assets/nautica/pescador-cubierta.jpg", alt: "Pescador en la cubierta de un yate de pesca deportiva" },
                  { src: "/assets/nautica/yate-mar.jpg", alt: "Yate navegando en aguas azules" },
                ].map((ph, k) => (
                  <div key={ph.src} className={`relative ${k === 0 ? "col-span-2 sm:col-span-1" : ""}`}>
                    <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 640px) 400px, 100vw" className="object-cover" />
                  </div>
                ))}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/25" />
              <div className="relative -mt-10 p-8 sm:absolute sm:inset-x-0 sm:bottom-0 sm:mt-0 sm:p-14">
                <p className="label text-sky">Nosotros</p>
                <h2 id="nosotros-t" className="display t-section mt-3 max-w-[16ch]">
                  Desde Los Cabos, para negocios que no se detienen.
                </h2>
                <p className="t-sub mt-4 max-w-2xl text-mist/80">
                  Somos un equipo pequeño de ingenieros. Construimos y operamos nuestros
                  propios productos, así que pensamos como dueños.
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
                  <li key={name} className="flex items-center gap-4 rounded-[20px] bg-card p-5" data-fade>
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
        <section id="contacto" className="pb-20 sm:pb-24" aria-labelledby="contacto-t">
          <div className="wrap">
            <div className="relative isolate overflow-hidden rounded-[28px] bg-card px-6 py-24 text-center sm:py-32">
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
