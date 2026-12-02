import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BookingMockup, DashboardMockup, ErpMockup } from "@/components/Mockups";

type Product = {
  name: string;
  kind: "Producto" | "Proyecto propio" | "Caso de estudio";
  category: string;
  tagline: string;
  description: string;
  url: string;
  featured?: boolean;
  /** Logo (SVG) centrado sobre negro */
  logo?: { src: string; width: string };
  /** Foto de fondo para la cabecera de la tarjeta */
  photo?: string;
};

const products: Product[] = [
  {
    name: "Papillon ERP",
    kind: "Caso de estudio",
    category: "Operación náutica",
    tagline: "28 módulos en producción",
    description:
      "ERP a la medida para una operadora de yates en Los Cabos: reservas, flota, tripulación, mantenimiento y finanzas conectados en un solo sistema.",
    url: "https://www.papillonyachts.com",
    featured: true,
    logo: { src: "/assets/papillon-icon-white.svg", width: "w-24" },
  },
  {
    name: "QuickTurno",
    kind: "Producto",
    category: "Atención al cliente",
    tagline: "Tu WhatsApp contesta y agenda solo",
    description:
      "Recepcionista por WhatsApp que contesta, agenda citas y toma pedidos las 24 horas.",
    url: "https://www.quickturno.app",
    logo: { src: "/assets/qt-logo.svg", width: "w-14" },
  },
  {
    name: "Cabo Rico",
    kind: "Proyecto propio",
    category: "Turismo de lujo",
    tagline: "Reservas de experiencias en Los Cabos",
    description:
      "Concierge de lujo: yates, villas y experiencias curadas para visitantes exigentes.",
    url: "https://www.caboricotours.com",
    photo: "/assets/work-caborico-hero.jpg",
  },
  {
    name: "Procura",
    kind: "Producto",
    category: "Compras y finanzas",
    tagline: "Compras entre organizaciones en un solo flujo",
    description:
      "Compras, gastos, facturas y conciliación bancaria centralizados y listos para tu contador.",
    url: "https://www.procuraos.app",
    logo: { src: "/assets/procura-icon.svg", width: "w-20" },
  },
  {
    name: "FleetNautic",
    kind: "Producto",
    category: "Operación náutica",
    tagline: "Charters, tours y flota en un solo lugar",
    description:
      "Reservas, flota, tripulación y finanzas para charters y experiencias en el mar.",
    url: "https://www.fleetnautic.com",
  },
  {
    name: "Tractio",
    kind: "Producto",
    category: "Logística y transporte",
    tagline: "Rentabilidad real por viaje",
    description:
      "Inspecciones con checklist, gastos por foto y facturas ligadas a cada viaje.",
    url: "https://www.tractio.com.mx",
  },
  {
    name: "Xayac",
    kind: "Producto",
    category: "Asistencia y nómina",
    tagline: "Checador de asistencia biométrico",
    description:
      "Kiosko con RFID, huella y reconocimiento facial, más app con geolocalización para equipos en campo.",
    url: "https://www.xayac.com",
    photo: "/assets/checador-pack-kiosko.jpg",
  },
];

const steps = [
  {
    step: "01",
    title: "Entendemos la operación",
    img: "/assets/how-understand.jpg",
    description:
      "Antes de escribir código, entendemos cómo funciona tu negocio, dónde se pierde tiempo y qué procesos necesitan mejorar.",
  },
  {
    step: "02",
    title: "Diseñamos el sistema",
    img: "/assets/how-build.jpg",
    description:
      "Convertimos esos procesos en una arquitectura clara: flujos, interfaces, datos e integraciones alrededor de tu operación.",
  },
  {
    step: "03",
    title: "Construimos, desplegamos y evolucionamos",
    img: "/assets/how-deploy.jpg",
    description:
      "Llevamos el software a producción con infraestructura lista para crecer. Después medimos, mejoramos y agregamos capacidades.",
  },
];

const values = [
  {
    title: "Equipo senior",
    description:
      "Trabajas directamente con ingenieros con experiencia real en producción.",
  },
  {
    title: "Comunicación directa",
    description:
      "Sin intermediarios: hablas con quien escribe el código y toma las decisiones técnicas.",
  },
  {
    title: "Entrega iterativa",
    description:
      "Ciclos cortos con entregables visibles desde la primera semana.",
  },
  {
    title: "Enfoque en el negocio",
    description:
      "Cada decisión técnica se mide contra el impacto real en tus resultados.",
  },
];

// TODO: agregar el rol (y foto) de cada integrante.
const team: { name: string; initials: string; role?: string }[] = [
  { name: "Axel Leonardo Sandoval Heredia", initials: "AS" },
  { name: "Jose Luis De Los Santos Sandoval", initials: "JS" },
  { name: "Victor Manuel Aguirre", initials: "VA" },
];

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`text-xs font-semibold uppercase tracking-[0.22em] ${
        dark ? "text-[#9a6b1f]" : "text-accent"
      }`}
    >
      {children}
    </span>
  );
}

export default function Home() {
  return (
    <div id="top" className="flex min-h-full flex-col bg-ink text-foreground">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative isolate overflow-hidden text-ink-text">
          <Image
            src="/assets/hero-marina.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover object-[70%_center]"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#dfe9ec]/90 via-[#e6ecea]/55 to-transparent" />
          <div className="mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-center px-6 py-24">
            <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl">
              Sistemas de software que{" "}
              <span className="text-[#b07d24]">operan negocios</span> reales.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-text/75">
              Pacífico es una consultora de software en Los Cabos. Diseñamos y
              construimos sistemas a la medida que simplifican operaciones,
              automatizan procesos y hacen crecer negocios.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="#proceso"
                className="rounded-lg bg-white/90 px-6 py-3 text-center text-sm font-semibold text-ink shadow-sm transition hover:bg-white"
              >
                Ver cómo trabajamos
              </a>
              <a
                href="#contacto"
                className="rounded-lg bg-ink px-6 py-3 text-center text-sm font-semibold text-foreground transition hover:bg-black"
              >
                Agendar llamada
              </a>
            </div>
          </div>
        </section>

        {/* Productos */}
        <section id="productos" className="relative isolate overflow-hidden bg-ink py-24">
          <Image
            src="/assets/bg-sunset.jpg"
            alt=""
            fill
            sizes="100vw"
            className="-z-20 object-cover opacity-60 blur-sm"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/40 via-ink/80 to-ink" />
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-xl text-4xl font-extrabold tracking-tight sm:text-5xl">
                Software hecho para operaciones reales.
              </h2>
              <p className="max-w-sm text-sm text-muted md:text-right">
                Productos propios y sistemas para clientes, de turismo y
                hospitalidad a logística y compras entre empresas.
              </p>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((p) => (
                <a
                  key={p.name}
                  href={p.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={`group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-panel/95 p-6 transition hover:-translate-y-1 hover:border-accent/50 hover:shadow-2xl hover:shadow-black/40 ${
                    p.featured ? "sm:col-span-2" : ""
                  }`}
                >
                  {p.featured && (
                    <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/15 blur-3xl" />
                  )}
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/70">
                      {p.kind}
                    </span>
                    <span className="text-[11px] text-muted">{p.category}</span>
                  </div>
                  <div className="relative -mx-6 mt-5 flex h-40 items-center justify-center overflow-hidden border-y border-white/10 bg-black">
                    {p.photo ? (
                      <Image
                        src={p.photo}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : p.logo ? (
                      // SVG plano: se sirve tal cual, sin optimizar
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={p.logo.src}
                        alt={p.name}
                        className={`${p.logo.width} h-auto transition duration-500 group-hover:scale-105`}
                      />
                    ) : (
                      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-2xl font-black text-ink">
                        {p.name[0]}
                      </span>
                    )}
                    {p.name === "Cabo Rico" && (
                      <span className="absolute left-4 top-3 text-2xl font-black uppercase leading-none tracking-tight text-white drop-shadow">
                        Cabo
                        <br />
                        Rico
                      </span>
                    )}
                  </div>
                  <h3 className="mt-5 text-xl font-bold">{p.name}</h3>
                  <p className="mt-1 text-sm font-medium text-accent-2">{p.tagline}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {p.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold">
                    {p.kind === "Caso de estudio" ? "Ver sitio ↗" : "Ver producto"}
                    {p.kind !== "Caso de estudio" && (
                      <span className="transition group-hover:translate-x-1">&rarr;</span>
                    )}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Servicios / Lo que construimos */}
        <section id="servicios" className="bg-sand py-24 text-ink-text">
          <div className="mx-auto max-w-6xl px-6">
            <div className="text-center">
              <Eyebrow dark>Servicios</Eyebrow>
              <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
                Lo que construimos
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-ink-muted">
                Desde ERP y sistemas de reservas hasta aplicaciones web,
                automatizaciones e integraciones. Cada solución se diseña
                alrededor de la forma en que realmente opera tu negocio.
              </p>
            </div>
            <div className="mt-14 grid gap-5 lg:grid-cols-2">
              <div className="rounded-3xl bg-white p-5 shadow-sm">
                <DashboardMockup />
                <h3 className="mt-6 text-xl font-bold">Herramientas internas</h3>
                <p className="mt-2 text-ink-muted">
                  Dashboards, paneles de administración y flujos de trabajo que
                  mantienen a tus equipos organizados y tu operación bajo control.
                </p>
              </div>
              <div className="rounded-3xl bg-white p-5 shadow-sm">
                <BookingMockup />
                <h3 className="mt-6 text-xl font-bold">Reservas y pagos</h3>
                <p className="mt-2 text-ink-muted">
                  Sistemas de reservas, agenda y pagos diseñados alrededor de cómo
                  tus clientes compran y cómo tu equipo opera.
                </p>
              </div>
              <div className="grid items-center gap-6 rounded-3xl bg-white p-5 shadow-sm lg:col-span-2 lg:grid-cols-[1fr_1.6fr]">
                <div className="lg:pl-4">
                  <h3 className="text-xl font-bold">Sistemas de negocio</h3>
                  <p className="mt-2 text-ink-muted">
                    ERP, CRM y plataformas a la medida que conectan las áreas
                    críticas de tu negocio en un solo sistema. También
                    modernizamos sistemas legacy y montamos la infraestructura
                    cloud para que escalen.
                  </p>
                </div>
                <ErpMockup />
              </div>
            </div>
          </div>
        </section>

        {/* Quiénes somos */}
        <section id="nosotros" className="bg-paper py-24 text-ink-text">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <Eyebrow dark>Quiénes somos</Eyebrow>
                <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
                  Un equipo pequeño que construye software serio.
                </h2>
                <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src="/assets/flota-computadora.jpg"
                    alt="Un cliente operando su flota con el ERP que construimos"
                    fill
                    sizes="(min-width: 1024px) 560px, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="space-y-5 text-lg leading-relaxed text-ink-muted lg:pt-10">
                <p>
                  Pacífico nació en Los Cabos, construyendo software para
                  negocios que no pueden darse el lujo de detenerse: operadoras
                  de yates, empresas de transporte, consultorios y equipos en
                  campo.
                </p>
                <p>
                  No solo hacemos proyectos para clientes: también diseñamos y
                  operamos nuestros propios productos. Eso nos obliga a pensar
                  como dueños: en costos, en soporte y en lo que pasa después
                  del lanzamiento.
                </p>
              </div>
            </div>

            <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 sm:grid-cols-3">
              {[
                { value: "7", label: "productos y sistemas en operación" },
                { value: "28", label: "módulos en producción en un solo ERP" },
                { value: "1", label: "equipo de la idea a producción, sin intermediarios" },
              ].map((s) => (
                <div key={s.label} className="bg-white p-8">
                  <div className="text-5xl font-extrabold tracking-tight">{s.value}</div>
                  <div className="mt-2 text-sm text-ink-muted">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((v) => (
                <div key={v.title} className="border-t-2 border-ink-text pt-4">
                  <h3 className="font-bold">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {v.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-16">
              <h3 className="text-xl font-bold">El equipo</h3>
              <div className="mt-6 grid gap-5 sm:grid-cols-3">
                {team.map((m) => (
                  <div key={m.name} className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-bold text-accent-2">
                      {m.initials}
                    </div>
                    <div>
                      <div className="font-semibold leading-snug">{m.name}</div>
                      {m.role && <div className="text-sm text-ink-muted">{m.role}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Cómo trabajamos */}
        <section id="proceso" className="bg-white py-24 text-ink-text">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Cómo trabajamos
            </h2>
            <p className="mt-3 text-ink-muted">
              De problema de negocio a sistema en producción.
            </p>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {steps.map((s) => (
                <div key={s.step} className="flex flex-col rounded-2xl bg-paper p-7">
                  <span className="font-mono text-sm font-semibold text-[#9a6b1f]">
                    {s.step}
                  </span>
                  <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                    {s.description}
                  </p>
                  <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-xl">
                    <Image
                      src={s.img}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 340px, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Hecho para producción */}
        <section className="grid bg-paper text-ink-text lg:grid-cols-2">
          <div className="mx-auto flex max-w-xl flex-col justify-center px-6 py-24 lg:ml-auto lg:mr-0 lg:pr-16">
            <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Hecho para producción
            </h2>
            <p className="mt-6 leading-relaxed text-ink-muted">
              No construimos prototipos para quedarse en una demo. Construimos
              sistemas que tienen que funcionar cuando el negocio está operando.
              Infraestructura, seguridad, rendimiento, datos e integraciones
              forman parte del sistema desde el principio. El objetivo no es
              entregar código: es entregar software que puedas usar todos los
              días.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#productos"
                className="rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-foreground transition hover:bg-black"
              >
                Ver productos &rarr;
              </a>
              <a
                href="#contacto"
                className="rounded-lg border border-black/15 bg-white px-5 py-3 text-sm font-semibold transition hover:border-black/40"
              >
                Hablemos
              </a>
            </div>
          </div>
          <div className="relative min-h-80">
            <Image
              src="/assets/prod-sunset.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </section>

        {/* Contacto */}
        <section id="contacto" className="relative isolate overflow-hidden py-32">
          <Image
            src="/assets/cta-marina.jpg"
            alt=""
            fill
            sizes="100vw"
            className="-z-20 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/50 to-ink/80" />
          <div className="mx-auto max-w-3xl px-6 text-center">
            <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              ¿Tienes una operación que debería{" "}
              <span className="text-accent-2">funcionar mejor?</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-white/70">
              Cuéntanos cómo funciona tu negocio, qué procesos te están frenando
              y qué necesitas construir. Diseñemos juntos el sistema que tu
              operación necesita.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="mailto:contacto@somospacifico.tech"
                className="rounded-lg bg-white/95 px-6 py-3 text-sm font-semibold text-ink transition hover:bg-white"
              >
                Hablar sobre mi sistema &rarr;
              </a>
              <a
                href="#productos"
                className="rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold transition hover:border-white/50"
              >
                Ver productos
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
