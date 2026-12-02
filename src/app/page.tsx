import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Ocean } from "@/components/Ocean";
import { Orb } from "@/components/Orb";
import { Tilt } from "@/components/Tilt";
import { Motion } from "@/components/Motion";
import { Split } from "@/components/Split";

type Product = {
  name: string;
  kind: "Producto" | "Proyecto propio" | "Caso de estudio";
  category: string;
  tagline: string;
  description: string;
  url: string;
  logo?: { src: string; width: string };
  photo?: string;
};

const products: Product[] = [
  {
    name: "Papillon ERP",
    kind: "Caso de estudio",
    category: "Operación náutica",
    tagline: "28 módulos en producción.",
    description:
      "ERP a la medida para una operadora de yates en Los Cabos: reservas, flota, tripulación, mantenimiento y finanzas conectados en un solo sistema.",
    url: "https://www.papillonyachts.com",
    logo: { src: "/assets/papillon-icon-white.svg", width: "w-32" },
  },
  {
    name: "QuickTurno",
    kind: "Producto",
    category: "Atención al cliente",
    tagline: "Tu WhatsApp contesta y agenda solo.",
    description:
      "Recepcionista por WhatsApp que contesta, agenda citas y toma pedidos las 24 horas para barberías, consultorios y restaurantes.",
    url: "https://www.quickturno.app",
    logo: { src: "/assets/qt-logo.svg", width: "w-20" },
  },
  {
    name: "Cabo Rico",
    kind: "Proyecto propio",
    category: "Turismo de lujo",
    tagline: "Tu península privada.",
    description:
      "Plataforma de reservas de experiencias en Los Cabos: yates, villas y concierge para visitantes exigentes.",
    url: "https://www.caboricotours.com",
    photo: "/assets/work-caborico-hero.jpg",
  },
  {
    name: "Procura",
    kind: "Producto",
    category: "Compras y finanzas",
    tagline: "Compras entre organizaciones, en un solo flujo.",
    description:
      "Compras, gastos, facturas y conciliación bancaria centralizados y listos para trabajar con tu contador.",
    url: "https://www.procuraos.app",
    logo: { src: "/assets/procura-icon.svg", width: "w-28" },
  },
  {
    name: "FleetNautic",
    kind: "Producto",
    category: "Operación náutica",
    tagline: "Charters, tours y flota en un solo lugar.",
    description:
      "Reservas, flota, tripulación y finanzas para charters, tours y experiencias en el mar.",
    url: "https://www.fleetnautic.com",
    photo: "/assets/flota-mar.jpg",
  },
  {
    name: "Tractio",
    kind: "Producto",
    category: "Logística y transporte",
    tagline: "Rentabilidad real por viaje.",
    description:
      "Operación de flotas de transporte: inspecciones con checklist, gastos por foto y facturas ligadas a cada viaje.",
    url: "https://www.tractio.com.mx",
  },
  {
    name: "Xayac",
    kind: "Producto",
    category: "Asistencia y nómina",
    tagline: "El checador que sí sabe dónde estás.",
    description:
      "Kiosko biométrico con RFID, huella y reconocimiento facial, más app con geolocalización para equipos en campo.",
    url: "https://www.xayac.com",
    photo: "/assets/checador-pack-kiosko.jpg",
  },
];

const services = [
  {
    title: "Herramientas internas",
    description: "Dashboards, paneles y flujos que mantienen tu operación bajo control.",
  },
  {
    title: "Reservas y pagos",
    description: "Agenda, reservas y cobros diseñados alrededor de cómo compran tus clientes.",
  },
  {
    title: "Sistemas de negocio",
    description: "ERP, CRM y plataformas que conectan todas las áreas críticas en un solo sistema.",
  },
  {
    title: "Automatización",
    description: "WhatsApp, integraciones y procesos que hoy alguien hace a mano, resueltos solos.",
  },
  {
    title: "Modernización y cloud",
    description: "Migramos sistemas legacy e instalamos la infraestructura para que escalen.",
  },
];

const steps = [
  {
    n: "01",
    title: "Entendemos la operación",
    description:
      "Antes de escribir código, entendemos cómo funciona tu negocio, dónde se pierde tiempo y qué procesos necesitan mejorar.",
    img: "/assets/how-understand.jpg",
  },
  {
    n: "02",
    title: "Diseñamos el sistema",
    description:
      "Convertimos esos procesos en una arquitectura clara: flujos, interfaces, datos e integraciones alrededor de tu operación.",
    img: "/assets/how-build.jpg",
  },
  {
    n: "03",
    title: "Construimos y evolucionamos",
    description:
      "Lo llevamos a producción con infraestructura lista para crecer. Después medimos, mejoramos y agregamos capacidades.",
    img: "/assets/how-deploy.jpg",
  },
];

const values = [
  ["Equipo senior", "Trabajas con ingenieros con experiencia real en producción."],
  ["Comunicación directa", "Hablas con quien escribe el código y toma las decisiones."],
  ["Entrega iterativa", "Avances visibles desde la primera semana."],
  ["Enfoque en el negocio", "Cada decisión técnica se mide contra tus resultados."],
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
  { t: "— en producción, todos los días, desde Los Cabos para el mundo." },
];

function SectionLabel({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div className="label flex items-center gap-3" data-fade>
      <span>{n}</span>
      <span className="h-px w-8 bg-current opacity-40" />
      <span>{children}</span>
    </div>
  );
}

export default function Home() {
  return (
    <div id="top" className="bg-ink text-mist">
      <Motion />
      <Header />
      <main>
        {/* ───────── Hero ───────── */}
        <section className="grain relative flex h-[100svh] min-h-[640px] flex-col justify-end overflow-hidden bg-ink">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_75%,#12285a_0%,#0a1a3d_35%,#04060b_75%)]" />
          <Ocean className="absolute inset-0" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
          <div className="relative px-5 pb-8 sm:px-8">
            <h1 className="display text-[15vw] sm:text-[11.5vw] lg:text-[9.6vw]">
              <Split parts={["Software que opera"]} heroIndexStart={0} />
              <br />
              <Split parts={["negocios", { t: "reales.", serif: true }]} heroIndexStart={3} />
            </h1>
            <div className="hero-fade mt-8 grid gap-6 border-t border-white/15 pt-5 sm:grid-cols-3">
              <p className="label text-haze">Consultoría de software — Los Cabos, MX</p>
              <p className="max-w-sm text-sm leading-relaxed text-mist/75">
                Diseñamos y construimos sistemas a la medida que simplifican
                operaciones, automatizan procesos y hacen crecer negocios.
              </p>
              <p className="label text-haze sm:text-right">Scroll ↓</p>
            </div>
          </div>
        </section>

        {/* ───────── Manifiesto ───────── */}
        <section
          data-manifesto
          className="flex h-[100svh] flex-col items-center justify-center bg-[linear-gradient(180deg,#04060b_0%,#0a1a3d_100%)] px-5 sm:px-8"
        >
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
        <section id="productos" className="bg-navy px-5 py-28 text-mist sm:px-8 sm:py-40">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <SectionLabel n="01">Productos (07)</SectionLabel>
              <h2 className="display mt-6 text-[13vw] sm:text-[8vw]" data-split>
                <Split parts={["Siete sistemas."]} />
                <br />
                <Split parts={[{ t: "Una", serif: true }, "obsesión."]} />
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-haze" data-fade>
              Productos propios y sistemas para clientes. Todos en operación,
              todos construidos por el mismo equipo.
            </p>
          </div>

          <ol className="mt-20 sm:mt-28">
            {products.map((p, i) => (
              <li key={p.name} className="border-t border-white/15">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group grid gap-6 py-10 md:grid-cols-[5rem_1fr_1.15fr] md:gap-10 md:py-14"
                >
                  <span className="label pt-3 text-haze">
                    {String(i + 1).padStart(2, "0")} / 07
                  </span>
                  <div className="flex flex-col" data-fade>
                    <p className="label text-haze">
                      {p.kind} · {p.category}
                    </p>
                    <h3 className="display mt-4 text-5xl transition-transform duration-500 group-hover:translate-x-2 sm:text-7xl">
                      {p.name}
                    </h3>
                    <p className="serif mt-3 text-2xl text-mist/80 sm:text-3xl">{p.tagline}</p>
                    <p className="mt-5 max-w-md text-sm leading-relaxed text-haze">
                      {p.description}
                    </p>
                    <span className="label mt-8 inline-flex w-fit items-center gap-2 border-b border-white/30 pb-1 transition group-hover:border-sky group-hover:text-sky">
                      Visitar {p.name} ↗
                    </span>
                  </div>
                  <Tilt className="rounded-md">
                  <div
                    data-reveal
                    className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-md bg-[radial-gradient(circle_at_50%_40%,#12285a,#04060b_75%)]"
                  >
                    {p.photo ? (
                      <Image
                        src={p.photo}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover transition duration-700 group-hover:scale-[1.04]"
                      />
                    ) : p.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={p.logo.src}
                        alt={p.name}
                        className={`${p.logo.width} h-auto transition duration-700 group-hover:scale-110`}
                      />
                    ) : (
                      <span className="display text-[9rem] text-mist transition duration-700 group-hover:scale-110">
                        {p.name[0]}
                      </span>
                    )}
                    <span className="label absolute bottom-4 left-4 text-white/70">{p.name}</span>
                  </div>
                  </Tilt>
                </a>
              </li>
            ))}
          </ol>
        </section>

        {/* ───────── Servicios ───────── */}
        <section id="servicios" className="grain relative bg-ink px-5 py-28 sm:px-8 sm:py-40">
          <SectionLabel n="02">Servicios</SectionLabel>
          <h2 className="display mt-6 text-[13vw] sm:text-[8vw]" data-split>
            <Split parts={["Lo que", { t: "construimos.", serif: true }]} />
          </h2>
          <ul className="mt-20">
            {services.map((s, i) => (
              <li
                key={s.title}
                className="group relative grid items-baseline gap-3 border-t border-white/15 py-8 transition-colors duration-500 hover:bg-sky hover:text-white md:grid-cols-[5rem_1fr_22rem] md:px-4"
                data-fade
              >
                <span className="label text-haze group-hover:text-white/80">0{i + 1}</span>
                <h3 className="pr-6 text-4xl font-medium tracking-[-0.03em] transition-transform duration-500 group-hover:translate-x-3 sm:text-5xl xl:text-6xl">
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-haze group-hover:text-white/85">
                  {s.description}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* ───────── Quiénes somos ───────── */}
        <section id="nosotros" className="bg-navy px-5 py-28 text-mist sm:px-8 sm:py-40">
          <SectionLabel n="03">Quiénes somos</SectionLabel>
          <h2 className="display mt-6 max-w-[14ch] text-[12vw] sm:text-[7.2vw]" data-split>
            <Split
              parts={["Tres personas.", "Siete productos.", { t: "Cero", serif: true }, "intermediarios."]}
            />
          </h2>

          <div className="mt-20 grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div data-reveal className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-ink">
              <Image
                src="/assets/flota-computadora.jpg"
                alt="Un cliente operando su flota con el ERP que construimos"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-between gap-14">
              <div className="space-y-6 text-xl leading-relaxed text-mist/80 sm:text-2xl" data-fade>
                <p>
                  Pacífico nació en Los Cabos, construyendo software para
                  negocios que no pueden darse el lujo de detenerse: operadoras
                  de yates, transporte, consultorios y equipos en campo.
                </p>
                <p className="text-haze">
                  También diseñamos y operamos nuestros propios productos. Eso
                  nos obliga a pensar como dueños: en costos, en soporte y en lo
                  que pasa después del lanzamiento.
                </p>
              </div>

              <dl className="grid grid-cols-3 border-t border-white/15 pt-6" data-fade>
                {[
                  ["07", "productos en operación"],
                  ["28", "módulos en un solo ERP"],
                  ["03", "personas, de la idea a producción"],
                ].map(([v, l]) => (
                  <div key={l}>
                    <dt className="display text-5xl sm:text-7xl">{v}</dt>
                    <dd className="label mt-3 pr-4 text-haze">{l}</dd>
                  </div>
                ))}
              </dl>

              <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
                {values.map(([t, d]) => (
                  <div key={t} className="border-t border-white/50 pt-3" data-fade>
                    <dt className="font-semibold">{t}</dt>
                    <dd className="mt-1 text-sm text-haze">{d}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="mt-28">
            <p className="label text-haze" data-fade>
              El equipo
            </p>
            <ul className="mt-6">
              {team.map((name, i) => (
                <li
                  key={name}
                  className="group flex items-baseline gap-6 border-t border-white/15 py-6 last:border-b"
                  data-fade
                >
                  <span className="label w-10 text-haze">0{i + 1}</span>
                  <span className="text-3xl font-medium tracking-[-0.03em] transition-all duration-500 group-hover:translate-x-3 sm:text-6xl">
                    {name.split(" ").slice(0, -1).join(" ")}{" "}
                    <span className="serif">{name.split(" ").slice(-1)}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────── Proceso ───────── */}
        <section id="proceso" className="grain relative bg-ink px-5 py-28 sm:px-8 sm:py-40">
          <SectionLabel n="04">Proceso</SectionLabel>
          <h2 className="display mt-6 text-[12vw] sm:text-[7.2vw]" data-split>
            <Split parts={["De problema", "a", { t: "producción.", serif: true }]} />
          </h2>
          <div className="mt-20 grid gap-14 md:grid-cols-3 md:gap-8">
            {steps.map((s) => (
              <article key={s.n} className="flex flex-col">
                <div data-reveal className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-ink-2">
                  <Image
                    src={s.img}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div data-fade>
                  <p className="serif mt-6 text-5xl text-haze">{s.n}</p>
                  <h3 className="mt-3 text-2xl font-medium tracking-tight">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-haze">{s.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ───────── Hecho para producción ───────── */}
        <section className="relative h-[90svh] min-h-[560px] overflow-hidden bg-ink">
          <div className="absolute inset-[-12%_0]" data-parallax="8">
            <Image
              src="/assets/prod-sunset.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-navy/30" />
          <div className="relative flex h-full flex-col justify-end px-5 pb-12 sm:px-8">
            <h2 className="display text-[13vw] sm:text-[8vw]" data-split>
              <Split parts={["Hecho para", { t: "producción.", serif: true }]} />
            </h2>
            <p className="mt-6 max-w-xl text-mist/85" data-fade>
              Infraestructura, seguridad, rendimiento, datos e integraciones
              forman parte del sistema desde el día uno. El objetivo no es
              entregar código: es entregar software que uses todos los días.
            </p>
          </div>
        </section>

        {/* ───────── Contacto ───────── */}
        <section
          id="contacto"
          className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_70%_80%_at_80%_50%,#12285a_0%,#0a1a3d_45%,#04060b_100%)] px-5 py-28 text-mist sm:px-8 sm:py-40"
        >
          <Orb className="absolute -right-[25%] top-1/2 -z-10 h-[85%] w-[150%] -translate-y-1/2 opacity-60 sm:-right-[16%] sm:h-[115%] sm:w-[62%] sm:opacity-85" />
          <SectionLabel n="05">Contacto</SectionLabel>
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
        </section>
      </main>
      <Footer />
    </div>
  );
}
