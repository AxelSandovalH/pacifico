import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Orb } from "@/components/Orb";
import { Underwater } from "@/components/Underwater";
import { DepthMeter } from "@/components/DepthMeter";
import { Tilt } from "@/components/Tilt";
import { Motion } from "@/components/Motion";
import { Split } from "@/components/Split";

/* ─────────────────────────── Contenido ─────────────────────────── */

type Product = {
  name: string;
  kind: "Producto" | "Proyecto propio" | "Caso de estudio";
  category: string;
  tagline: string;
  description: string;
  url: string;
  logo?: { src: string; width: string };
  photo?: string;
  /** Clases del grid bento */
  span: string;
};

const products: Product[] = [
  {
    name: "FleetNautic",
    kind: "Producto",
    category: "Operación náutica",
    tagline: "Charters, tours y flota en un solo lugar.",
    description:
      "Reservas, flota, tripulación y finanzas en pesos y dólares para operadoras de yates y experiencias en el mar. Nació de operar Papillon en Los Cabos.",
    url: "https://www.fleetnautic.com",
    photo: "/assets/flota-mar.jpg",
    span: "lg:col-span-4 lg:row-span-2",
  },
  {
    name: "QuickTurno",
    kind: "Producto",
    category: "Atención al cliente",
    tagline: "Tu WhatsApp contesta y agenda solo.",
    description:
      "Recepcionista por WhatsApp que agenda citas, toma pedidos, manda recordatorios y cobra anticipos las 24 horas.",
    url: "https://www.quickturno.app",
    logo: { src: "/assets/qt-logo.svg", width: "w-16" },
    span: "lg:col-span-2",
  },
  {
    name: "Xayac",
    kind: "Producto",
    category: "Asistencia y nómina",
    tagline: "El checador que sí sabe dónde estás.",
    description:
      "Kiosko con RFID, huella y cámara, más app con geolocalización. Listo para el registro electrónico de jornada obligatorio.",
    url: "https://www.xayac.com",
    photo: "/assets/checador-pack-kiosko.jpg",
    span: "lg:col-span-2",
  },
  {
    name: "Tractio",
    kind: "Producto",
    category: "Logística y transporte",
    tagline: "Rentabilidad real por viaje.",
    description:
      "Checklists con foto que abren órdenes de servicio, gastos leídos por OCR y facturas XML ligadas a cada viaje.",
    url: "https://www.tractio.com.mx",
    span: "lg:col-span-2",
  },
  {
    name: "Procura",
    kind: "Producto",
    category: "Compras y finanzas",
    tagline: "De la requisición al pago, sin correos.",
    description:
      "Requisiciones, aprobaciones, cotizaciones y facturas del SAT conciliadas con el banco, listas para tu contador.",
    url: "https://www.procuraos.app",
    logo: { src: "/assets/procura-icon.svg", width: "w-20" },
    span: "lg:col-span-2",
  },
  {
    name: "Papillon ERP",
    kind: "Caso de estudio",
    category: "Operación náutica",
    tagline: "28 módulos en producción.",
    description:
      "El ERP de una operadora de yates en Los Cabos: reservas, flota, tripulación, mantenimiento y finanzas en un solo sistema.",
    url: "https://www.papillonyachts.com",
    logo: { src: "/assets/papillon-icon-white.svg", width: "w-24" },
    span: "lg:col-span-2",
  },
  {
    name: "Cabo Rico",
    kind: "Proyecto propio",
    category: "Turismo de lujo",
    tagline: "Tu península privada.",
    description:
      "Concierge de lujo en Los Cabos: yates, villas y vida nocturna reservados en un solo lugar.",
    url: "https://www.caboricotours.com",
    photo: "/assets/work-caborico-hero.jpg",
    span: "lg:col-span-4",
  },
];

const services = [
  ["Sistemas de negocio", "ERP, CRM y plataformas que conectan todas las áreas de tu operación."],
  ["Reservas y pagos", "Agenda, reservas y cobros diseñados alrededor de cómo compran tus clientes."],
  ["Automatización", "WhatsApp, integraciones y procesos que hoy alguien hace a mano, resueltos solos."],
  ["Herramientas internas", "Dashboards y paneles que mantienen tu operación bajo control."],
  ["Modernización y cloud", "Migramos sistemas legacy e instalamos la infraestructura para escalar."],
];

const steps = [
  {
    n: "01",
    title: "Entendemos la operación",
    description:
      "Antes de escribir código vemos cómo funciona tu negocio, dónde se pierde tiempo y qué procesos necesitan mejorar.",
    img: "/assets/how-understand.jpg",
  },
  {
    n: "02",
    title: "Diseñamos el sistema",
    description:
      "Convertimos esos procesos en una arquitectura clara: flujos, interfaces, datos e integraciones.",
    img: "/assets/how-build.jpg",
  },
  {
    n: "03",
    title: "Construimos y evolucionamos",
    description:
      "Lo llevamos a producción y después medimos, mejoramos y agregamos capacidades.",
    img: "/assets/how-deploy.jpg",
  },
];

// TODO: agregar el rol de cada integrante.
const team = [
  "Axel Leonardo Sandoval Heredia",
  "Jose Luis De Los Santos Sandoval",
  "Victor Manuel Aguirre",
];

const manifesto: { t: string; serif?: boolean }[] = [
  { t: "No construimos demos." },
  { t: "Construimos" },
  { t: "sistemas", serif: true },
  { t: "que operan" },
  { t: "negocios reales", serif: true },
  { t: "— en producción, todos los días." },
];

/* ─────────────────────────── Piezas ─────────────────────────── */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="label flex items-center gap-3 text-haze" data-fade>
      <span className="h-1.5 w-1.5 rounded-full bg-sky shadow-[0_0_10px_2px_rgba(91,140,255,0.6)]" />
      {children}
    </p>
  );
}

function ProductCard({ p }: { p: Product }) {
  const tall = p.span.includes("row-span-2");
  return (
    <Tilt className={`rounded-[28px] ${p.span}`}>
      <a
        href={p.url}
        target="_blank"
        rel="noreferrer noopener"
        className="group relative flex h-full min-h-[420px] flex-col overflow-hidden rounded-[28px] border border-white/10 bg-[radial-gradient(120%_90%_at_50%_0%,#12285a_0%,#0a1a3d_40%,#060a14_100%)] p-7 sm:p-9"
        data-fade
      >
        {p.photo ? (
          <>
            <Image
              src={p.photo}
              alt=""
              fill
              sizes={tall ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
              className="object-cover transition duration-[1.2s] ease-out group-hover:scale-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#04060b] via-[#04060b]/55 to-[#04060b]/10" />
          </>
        ) : p.logo ? (
          <div className="pointer-events-none absolute inset-x-0 top-[16%] flex justify-center">
            <div className="flex h-36 w-36 items-center justify-center rounded-[32px] border border-white/10 bg-white/[0.04] shadow-[0_30px_80px_-20px_rgba(91,140,255,0.45)] backdrop-blur transition duration-700 group-hover:-translate-y-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.logo.src} alt="" className={`${p.logo.width} h-auto`} />
            </div>
          </div>
        ) : (
          <span
            aria-hidden
            className="serif pointer-events-none absolute -right-4 -top-10 text-[16rem] leading-none text-sky/25 transition duration-700 group-hover:text-sky/40"
          >
            {p.name[0]}
          </span>
        )}

        <div className="relative mt-auto">
          <p className="label text-haze">
            {p.kind} · {p.category}
          </p>
          <h3 className={`mt-3 font-semibold tracking-[-0.04em] ${tall ? "text-5xl sm:text-7xl" : "text-4xl"}`}>
            {p.name}
          </h3>
          <p className={`serif mt-2 text-sky ${tall ? "text-3xl" : "text-2xl"}`}>{p.tagline}</p>
          <p className={`mt-4 text-sm leading-relaxed text-mist/70 ${tall ? "max-w-md" : ""}`}>
            {p.description}
          </p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm text-mist/90">
            Visitar
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 transition duration-500 group-hover:rotate-45 group-hover:bg-sky">
              ↗
            </span>
          </span>
        </div>
      </a>
    </Tilt>
  );
}

/* ─────────────────────────── Página ─────────────────────────── */

export default function Home() {
  return (
    <div id="top" className="overflow-x-clip bg-ink text-mist">
      <Motion />
      <Header />
      <DepthMeter />
      <main>
        {/* ───────── Hero: la superficie ───────── */}
        <section
          data-hero
          data-zone="Superficie"
          className="relative isolate flex h-[100svh] min-h-[680px] items-end overflow-hidden bg-[radial-gradient(ellipse_75%_85%_at_78%_45%,#12285a_0%,#0a1a3d_42%,#04060b_100%)] px-5 pb-12 sm:px-8 sm:pb-16"
        >
          <div data-hero-orb className="absolute inset-0 -z-10">
            <Orb className="absolute -right-[45%] top-[38%] h-[80%] w-[190%] -translate-y-1/2 opacity-70 sm:-right-[10%] sm:top-1/2 sm:h-[118%] sm:w-[70%] sm:opacity-95" />
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" />

          <div data-hero-copy className="w-full">
            <p className="hero-fade label mb-8 flex items-center gap-3 text-haze" style={{ animationDelay: "0.2s" }}>
              <span className="h-1.5 w-1.5 rounded-full bg-sky shadow-[0_0_10px_2px_rgba(91,140,255,0.6)]" />
              Pacífico · Consultoría de software · Los Cabos
            </p>
            <h1 className="display max-w-[13ch] text-[15vw] sm:text-[9vw] lg:text-[7.6vw]">
              <Split parts={["Calma en la superficie."]} heroIndexStart={0} />
              <br />
              <Split parts={["Potencia", { t: "debajo.", serif: true }]} heroIndexStart={4} />
            </h1>
            <div className="hero-fade mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-md text-lg leading-relaxed text-mist/75">
                Diseñamos y construimos el software que mueve negocios reales:
                flotas, reservas, compras y equipos en campo.
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="#productos"
                  className="rounded-full bg-mist px-6 py-3 text-sm font-medium text-ink transition hover:bg-white"
                >
                  Ver productos
                </a>
                <a
                  href="#contacto"
                  className="rounded-full border border-white/25 px-6 py-3 text-sm text-mist transition hover:border-sky hover:text-sky"
                >
                  Hablemos
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── La costa ───────── */}
        <section data-zone="Costa" className="relative h-[110svh] min-h-[640px] overflow-hidden bg-ink">
          <div className="absolute inset-[-10%_0]" data-parallax="7">
            <Image src="/assets/hf-coast.jpg" alt="Costa del Pacífico en Baja California al anochecer" fill sizes="100vw" className="object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-ink via-transparent to-ink" />
          <div className="relative mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-5 text-center sm:px-8">
            <Eyebrow>Desde Los Cabos</Eyebrow>
            <h2 className="display mt-6 text-[11vw] sm:text-[6.4vw]" data-split>
              <Split parts={["Nacimos frente al", { t: "Pacífico.", serif: true }]} />
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-mist/80" data-fade>
              Construyendo software para negocios que no pueden darse el lujo
              de detenerse: operadoras de yates, transporte, consultorios y
              equipos en campo.
            </p>
          </div>
        </section>

        {/* ───────── Manifiesto: bajo el agua ───────── */}
        <section
          data-manifesto
          data-zone="Bajo el agua"
          className="relative isolate flex h-[100svh] flex-col items-center justify-center overflow-hidden px-5 sm:px-8"
        >
          <Underwater className="absolute inset-0 -z-10" intensity={1} particles={700} />
          <p className="label mb-10 text-haze">Manifiesto</p>
          <p className="max-w-6xl text-center text-[8.5vw] font-medium leading-[1.02] tracking-[-0.035em] sm:text-[5.6vw] lg:text-[4.6vw]">
            {manifesto.flatMap((part, pi) =>
              part.t.split(" ").map((w, wi) => (
                <span key={`${pi}-${wi}`} className={`mf-word ${part.serif ? "serif text-sky" : ""}`}>
                  {w}{" "}
                </span>
              )),
            )}
          </p>
        </section>

        {/* ───────── Productos ───────── */}
        <section
          id="productos"
          data-zone="Productos"
          className="relative bg-[linear-gradient(180deg,#071027_0%,#04060b_30%)] px-5 py-28 sm:px-8 sm:py-40"
        >
          <div className="mx-auto max-w-[1400px]">
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <div>
                <Eyebrow>Productos · 07</Eyebrow>
                <h2 className="display mt-6 text-[12vw] sm:text-[7vw]" data-split>
                  <Split parts={["Siete productos."]} />
                  <br />
                  <Split parts={[{ t: "Un mismo océano.", serif: true }]} />
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-haze" data-fade>
                Empezamos con el ERP de Papillon. De operarlo nació FleetNautic,
                y Xayac hoy registra la asistencia de su tripulación. Cada
                producto sale de un problema real.
              </p>
            </div>

            <div className="mt-16 grid auto-rows-[minmax(420px,auto)] gap-4 sm:mt-24 lg:grid-cols-6">
              {products.map((p) => (
                <ProductCard key={p.name} p={p} />
              ))}
            </div>
          </div>
        </section>

        {/* ───────── Bioluminiscencia: hecho para producción ───────── */}
        <section data-zone="Profundidad" className="relative h-[95svh] min-h-[600px] overflow-hidden bg-ink">
          <div className="absolute inset-[-10%_0]" data-parallax="6">
            <Image src="/assets/hf-biolum.jpg" alt="" fill sizes="100vw" className="object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/20 to-ink" />
          <div className="relative flex h-full flex-col justify-end px-5 pb-16 sm:px-8">
            <h2 className="display text-[13vw] sm:text-[8vw]" data-split>
              <Split parts={["Hecho para", { t: "producción.", serif: true }]} />
            </h2>
            <p className="mt-6 max-w-xl text-mist/85" data-fade>
              Infraestructura, seguridad, datos e integraciones forman parte del
              sistema desde el día uno. No entregamos código: entregamos
              software que se usa todos los días.
            </p>
          </div>
        </section>

        {/* ───────── Servicios ───────── */}
        <section id="servicios" data-zone="Servicios" className="relative bg-ink px-5 py-28 sm:px-8 sm:py-40">
          <div className="mx-auto max-w-[1400px]">
            <Eyebrow>Servicios</Eyebrow>
            <h2 className="display mt-6 text-[12vw] sm:text-[7vw]" data-split>
              <Split parts={["Lo que", { t: "construimos.", serif: true }]} />
            </h2>
            <ul className="mt-16 grid gap-4 sm:mt-24 md:grid-cols-2 lg:grid-cols-3">
              {services.map(([title, description], i) => (
                <li
                  key={title}
                  className="group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[28px] border border-white/10 bg-[linear-gradient(160deg,#0d1b3f_0%,#070c19_70%)] p-8 transition duration-500 hover:border-sky/50"
                  data-fade
                >
                  <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-sky/0 blur-3xl transition duration-700 group-hover:bg-sky/25" />
                  <span className="label text-haze">0{i + 1}</span>
                  <div className="relative">
                    <h3 className="text-3xl font-semibold tracking-[-0.035em]">{title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-haze">{description}</p>
                  </div>
                </li>
              ))}
              <li data-fade>
                <a
                  href="#contacto"
                  className="group flex h-full min-h-[260px] flex-col justify-between rounded-[28px] bg-sky p-8 text-white transition hover:bg-[#6f9aff]"
                >
                  <span className="label text-white/80">¿Algo distinto?</span>
                  <span className="flex items-end justify-between gap-6">
                    <span className="text-3xl font-semibold tracking-[-0.035em]">
                      Si tu operación lo necesita, lo <span className="serif">diseñamos.</span>
                    </span>
                    <span className="text-3xl transition group-hover:rotate-45">↗</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </section>

        {/* ───────── Quiénes somos ───────── */}
        <section
          id="nosotros"
          data-zone="Nosotros"
          className="relative bg-[linear-gradient(180deg,#04060b_0%,#0a1a3d_100%)] px-5 py-28 sm:px-8 sm:py-40"
        >
          <div className="mx-auto max-w-[1400px]">
            <Eyebrow>Quiénes somos</Eyebrow>
            <h2 className="display mt-6 max-w-[15ch] text-[11vw] sm:text-[6.4vw]" data-split>
              <Split parts={["Tres personas.", "Siete productos.", { t: "Cero intermediarios.", serif: true }]} />
            </h2>

            <div className="mt-20 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
              <div data-reveal className="relative aspect-[16/11] overflow-hidden rounded-[28px] bg-ink">
                <Image
                  src="/assets/hf-wave.jpg"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-between gap-14">
                <div className="space-y-6 text-xl leading-relaxed text-mist/85 sm:text-2xl" data-fade>
                  <p>
                    Hablas con quien escribe el código y toma las decisiones.
                    Sin capas, sin juntas de más.
                  </p>
                  <p className="text-haze">
                    También operamos nuestros propios productos. Eso nos obliga a
                    pensar como dueños: en costos, en soporte y en lo que pasa
                    después del lanzamiento.
                  </p>
                </div>

                <dl className="grid grid-cols-3 gap-4 border-t border-white/15 pt-8">
                  {[
                    [7, "productos en operación"],
                    [28, "módulos en un solo ERP"],
                    [3, "personas, de la idea a producción"],
                  ].map(([v, l]) => (
                    <div key={l}>
                      <dt className="display text-5xl tabular-nums sm:text-7xl" data-count={v} data-pad="2">
                        {String(v).padStart(2, "0")}
                      </dt>
                      <dd className="label mt-3 pr-2 text-haze">{l}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <ul className="mt-24 grid gap-4 md:grid-cols-3">
              {team.map((name, i) => {
                const parts = name.split(" ");
                return (
                  <li
                    key={name}
                    className="rounded-[28px] border border-white/10 bg-white/[0.03] p-8 backdrop-blur"
                    data-fade
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_30%,#5b8cff,#12285a)] text-lg font-semibold">
                      {parts[0][0]}
                      {parts.at(-1)?.[0]}
                    </span>
                    <p className="mt-10 text-2xl font-semibold leading-tight tracking-[-0.03em]">
                      {parts.slice(0, -1).join(" ")} <span className="serif text-sky">{parts.at(-1)}</span>
                    </p>
                    <p className="label mt-3 text-haze">Equipo Pacífico · 0{i + 1}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ───────── Proceso ───────── */}
        <section id="proceso" data-zone="Proceso" className="relative bg-navy px-5 py-28 sm:px-8 sm:py-40">
          <div className="mx-auto max-w-[1400px]">
            <Eyebrow>Proceso</Eyebrow>
            <h2 className="display mt-6 text-[11vw] sm:text-[6.4vw]" data-split>
              <Split parts={["De problema", "a", { t: "producción.", serif: true }]} />
            </h2>
            <div className="relative mt-20">
              <div className="absolute left-0 right-0 top-0 hidden h-px bg-white/10 md:block" />
              <div
                data-draw
                className="absolute left-0 right-0 top-0 hidden h-px origin-left bg-gradient-to-r from-sky via-sky to-sky/0 shadow-[0_0_12px_rgba(91,140,255,0.8)] md:block"
              />
              <div className="grid gap-14 md:grid-cols-3 md:gap-6 md:pt-10">
                {steps.map((s) => (
                  <article key={s.n} className="flex flex-col">
                    <div data-reveal className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-ink-2">
                      <Image src={s.img} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                    </div>
                    <div data-fade>
                      <p className="serif mt-6 text-5xl text-sky">{s.n}</p>
                      <h3 className="mt-3 text-2xl font-semibold tracking-tight">{s.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-haze">{s.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ───────── Contacto: el fondo ───────── */}
        <section
          id="contacto"
          data-zone="Fondo"
          className="relative isolate overflow-hidden px-5 py-32 sm:px-8 sm:py-48"
        >
          <Underwater className="absolute inset-0 -z-10" intensity={0.55} particles={500} />
          <div className="mx-auto max-w-[1400px]">
            <Eyebrow>Contacto</Eyebrow>
            <h2 className="display mt-6 text-[12vw] sm:text-[7.6vw]" data-split>
              <Split parts={["¿Tu operación debería"]} />
              <br />
              <Split parts={[{ t: "funcionar mejor?", serif: true }]} />
            </h2>
            <div className="mt-16 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
              <p className="max-w-md text-lg leading-relaxed text-haze" data-fade>
                Cuéntanos cómo funciona tu negocio y qué te está frenando.
                Diseñemos juntos el sistema que tu operación necesita.
              </p>
              <a
                href="mailto:contacto@somospacifico.tech"
                className="group inline-flex items-center gap-4 rounded-full bg-mist py-3 pl-7 pr-3 text-ink transition hover:gap-6"
                data-fade
              >
                <span className="text-base sm:text-lg">contacto@somospacifico.tech</span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sky text-white transition group-hover:rotate-45">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
