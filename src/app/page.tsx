import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const services = [
  {
    title: "Desarrollo de software a medida",
    description:
      "Aplicaciones web y móviles diseñadas desde cero para resolver los problemas específicos de tu negocio.",
  },
  {
    title: "Consultoría tecnológica",
    description:
      "Diagnóstico de arquitectura, stack y procesos para tomar mejores decisiones técnicas antes de invertir.",
  },
  {
    title: "Modernización de sistemas",
    description:
      "Migramos sistemas legacy a arquitecturas modernas, escalables y fáciles de mantener.",
  },
  {
    title: "Cloud & DevOps",
    description:
      "Infraestructura como código, CI/CD y observabilidad para que tu producto escale sin fricción.",
  },
  {
    title: "Equipos dedicados",
    description:
      "Ingenieros senior integrados a tu equipo para acelerar el roadmap sin perder calidad.",
  },
  {
    title: "Product design & UX",
    description:
      "Investigación, prototipos e interfaces que convierten productos complejos en experiencias simples.",
  },
];

const products = [
  {
    name: "FleetNautic",
    category: "Operación náutica",
    description:
      "Reservas, flota, tripulación y finanzas en un solo sistema para charters, tours y experiencias en el mar. En operación en Los Cabos.",
    url: "https://www.fleetnautic.com",
  },
  {
    name: "QuickTurno",
    category: "Atención al cliente",
    description:
      "Recepcionista por WhatsApp que contesta, agenda citas y toma pedidos las 24 horas para barberías, consultorios y restaurantes.",
    url: "https://www.quickturno.app",
  },
  {
    name: "Tractio",
    category: "Logística y transporte",
    description:
      "Plataforma para operar flotas de transporte: rentabilidad por viaje, inspecciones con checklist, gastos por foto y facturas ligadas a cada viaje.",
    url: "https://www.tractio.com.mx",
  },
  {
    name: "ProcuraOS",
    category: "Finanzas y contabilidad",
    description:
      "Gastos, facturas y conciliación bancaria centralizados en un solo lugar, listos para trabajar con tu contador.",
    url: "https://www.procuraos.app",
  },
  {
    name: "Xayac",
    category: "Asistencia y nómina",
    description:
      "Checador de asistencia con kiosko biométrico (RFID, huella y reconocimiento facial) y app con geolocalización para equipos en campo.",
    url: "https://www.xayac.com",
  },
  {
    name: "Cabo Rico",
    category: "Turismo de lujo",
    description:
      "Plataforma de concierge de lujo en Los Cabos: reservas de yates, villas y experiencias curadas para visitantes exigentes.",
    url: "https://www.caboricotours.com",
  },
];

const differentiators = [
  {
    title: "Equipo senior",
    description:
      "Trabajas directamente con ingenieros con experiencia real en producción, no con junior sin supervisión.",
  },
  {
    title: "Entrega iterativa",
    description:
      "Ciclos cortos con entregables visibles desde la primera semana, no meses de silencio.",
  },
  {
    title: "Comunicación directa",
    description:
      "Sin intermediarios: hablas con quien escribe el código y toma las decisiones técnicas.",
  },
  {
    title: "Enfoque en el negocio",
    description:
      "Cada decisión técnica se evaluú contra el impacto real que tiene en tus resultados.",
  },
];

const process = [
  {
    step: "01",
    title: "Descubrimiento",
    description:
      "Entendemos tu negocio, tus usuarios y las restricciones técnicas antes de proponer nada.",
  },
  {
    step: "02",
    title: "Diseño de solución",
    description:
      "Definimos arquitectura, alcance y un plan de entrega realista junto a tu equipo.",
  },
  {
    step: "03",
    title: "Desarrollo",
    description:
      "Construimos en iteraciones cortas con revisiones constantes y visibilidad total del avance.",
  },
  {
    step: "04",
    title: "Lanzamiento & soporte",
    description:
      "Acompañamos el lanzamiento y seguimos disponibles para evolucionar el producto.",
  },
];

export default function Home() {
  return (
    <div id="top" className="flex min-h-full flex-col bg-ink text-foreground">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-grid">
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-[-10rem] h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
          </div>
          <div className="mx-auto max-w-6xl px-6 pb-24 pt-20 sm:pt-28">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center rounded-full border border-line px-4 py-1 text-xs text-muted">
                Consultoría & desarrollo de software
              </span>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl">
                Software a la medida que{" "}
                <span className="text-gradient">impulsa tu negocio</span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                Pacífico es la consultora de software que lleva tus ideas
                de negocio a productos digitales robustos, escalables y
                listos para crecer.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a
                  href="#contacto"
                  className="w-full rounded-full bg-foreground px-7 py-3 text-sm font-medium text-ink transition hover:opacity-90 sm:w-auto"
                >
                  Agenda una llamada
                </a>
                <a
                  href="#servicios"
                  className="w-full rounded-full border border-line px-7 py-3 text-sm font-medium text-foreground transition hover:border-foreground/40 sm:w-auto"
                >
                  Ver servicios
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Servicios */}
        <section id="servicios" className="border-t border-line/60 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Servicios
              </h2>
              <p className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Todo lo que necesitas para construir tu producto
              </p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="rounded-2xl border border-line bg-panel p-6 transition hover:border-accent/40"
                >
                  <h3 className="text-lg font-semibold text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Productos */}
        <section id="productos" className="border-t border-line/60 bg-ink-soft py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Productos
              </h2>
              <p className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Software que ya está en operación
              </p>
              <p className="mt-4 text-muted">
                Algunos de los productos que hemos diseñado y
                construido para negocios reales.
              </p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <a
                  key={product.name}
                  href={product.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex flex-col rounded-2xl border border-line bg-panel p-6 transition hover:border-accent/40"
                >
                  <span className="text-xs font-medium uppercase tracking-wide text-accent">
                    {product.category}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-foreground">
                    {product.name}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {product.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-foreground">
                    Visitar sitio
                    <span className="transition group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Nosotros / diferenciadores */}
        <section id="nosotros" className="border-t border-line/60 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Por qué Pacífico
              </h2>
              <p className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Un socio técnico, no solo un proveedor
              </p>
            </div>
            <div className="mt-12 grid gap-8 sm:grid-cols-2">
              {differentiators.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-accent to-accent-2" />
                  <div>
                    <h3 className="text-base font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Proceso */}
        <section id="proceso" className="border-t border-line/60 bg-ink-soft py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Proceso
              </h2>
              <p className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Cómo trabajamos contigo
              </p>
            </div>
            <div className="mt-12 grid gap-8 lg:grid-cols-4">
              {process.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-line bg-panel p-6"
                >
                  <span className="text-sm font-mono text-accent">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="contacto" className="border-t border-line/60 py-24">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Hablemos de tu próximo proyecto
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">
              Cuéntanos qué estás construyendo y te respondemos con
              una propuesta clara de cómo podemos ayudarte.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="mailto:contacto@somospacifico.tech"
                className="w-full rounded-full bg-foreground px-7 py-3 text-sm font-medium text-ink transition hover:opacity-90 sm:w-auto"
              >
                Escríbenos a contacto@somospacifico.tech
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
