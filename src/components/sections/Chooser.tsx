import Image from "next/image";
import Link from "next/link";

/**
 * Pantalla de entrada: dos puertas, Studio y Products. En escritorio quedan lado a
 * lado y la que tiene el mouse se ensancha; en celular van una sobre otra.
 */

type Door = {
  href: string;
  name: string;
  title: string;
  body: string;
  points: string[];
  cta: string;
  art: React.ReactNode;
};

const doors: Door[] = [
  {
    href: "/studio",
    name: "Pacífico Studio",
    title: "Software a la medida.",
    body: "Diseñamos y construimos el sistema que tu operación necesita, contigo, de principio a fin.",
    points: ["Diagnóstico", "Diseño", "Desarrollo", "Acompañamiento"],
    cta: "Entrar al Studio",
    art: (
      <Image src="/assets/p-studio.jpg" alt="" fill priority sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
    ),
  },
  {
    href: "/productos",
    name: "Pacífico Products",
    title: "Productos listos para usar.",
    body: "Software que ya opera flotas, transporte, reservas y nómina. Lo contratas y empiezas a usarlo.",
    points: ["FleetNautic", "Tractio", "QuickTurno", "Xayac"],
    cta: "Ver los productos",
    art: (
      <span className="grid h-full w-full grid-cols-2 grid-rows-2 gap-px bg-black">
        {[
          "/assets/fleetnautic/portada.jpg",
          "/assets/tractio/tractocamion.jpg",
          "/assets/nautica/catamaran-atardecer.jpg",
          "/assets/p-almacen.jpg",
        ].map((src) => (
          <span key={src} className="relative overflow-hidden">
            <Image src={src} alt="" fill priority sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover" />
          </span>
        ))}
      </span>
    ),
  },
];

export function Chooser() {
  return (
    <div className="flex min-h-[100svh] flex-col bg-ink px-[var(--gutter)] pb-6 pt-8 text-mist lg:h-[100svh]">
      <header className="hero-fade flex flex-col items-center text-center" style={{ animationDelay: "0.05s" }}>
        <span className="flex items-center gap-2.5">
          <Image src="/brand/logo-mark.png" alt="" width={64} height={64} className="h-7 w-7" priority />
          <span className="text-[19px] font-semibold tracking-tight">Pacífico</span>
        </span>
        <h1 className="display mt-6 text-[clamp(1.9rem,3.4vw,3.25rem)] leading-[1.05] [text-wrap:balance]">
          ¿Qué necesita tu negocio?
        </h1>
        <p className="mt-3 max-w-[34rem] text-[15px] text-haze sm:text-[17px]">
          Construimos software a la medida y también tenemos productos listos. Elige por dónde empezar.
        </p>
      </header>

      <main className="group/doors mt-8 flex min-h-0 flex-1 flex-col gap-4 lg:flex-row lg:gap-5">
        {doors.map((d, i) => (
          <Link
            key={d.href}
            href={d.href}
            className="door hero-fade group relative isolate flex min-h-[52svh] flex-col justify-end overflow-hidden rounded-[28px] bg-card p-7 ring-1 ring-white/[0.08] outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:p-10 lg:min-h-0 lg:flex-1 lg:transition-[flex-grow] lg:duration-700 lg:ease-[cubic-bezier(0.16,1,0.3,1)] lg:hover:grow-[1.35] lg:focus-visible:grow-[1.35]"
            style={{ animationDelay: `${0.2 + i * 0.12}s` }}
          >
            <span aria-hidden className="absolute inset-0 -z-20 transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
              {d.art}
            </span>
            <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/60 to-black/10" />
            {/* La otra puerta se oscurece mientras eliges una */}
            <span aria-hidden className="pointer-events-none absolute inset-0 z-10 bg-black opacity-0 transition-opacity duration-700 lg:group-hover/doors:opacity-45 lg:group-hover:!opacity-0" />
            <span className="label text-white/70">{d.name}</span>
            <span className="display mt-3 block text-[clamp(2rem,3.6vw,3.5rem)] leading-[1.02] text-white [text-wrap:balance]">{d.title}</span>
            <span className="mt-3 block max-w-[30rem] text-[15px] leading-snug text-white/75 sm:text-[17px]">{d.body}</span>
            <span className="mt-5 flex flex-wrap gap-2">
              {d.points.map((p) => (
                <span key={p} className="rounded-full bg-white/10 px-3 py-1 text-[12px] font-medium text-white/85 backdrop-blur">
                  {p}
                </span>
              ))}
            </span>
            <span className="mt-7 inline-flex items-center gap-2 self-start rounded-full bg-white px-6 py-3 text-[15px] font-medium text-black">
              {d.cta}
              <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
                →
              </span>
            </span>
          </Link>
        ))}
      </main>

      <footer className="hero-fade mt-6 flex flex-col items-center justify-between gap-1 text-center text-[12px] text-haze sm:flex-row sm:text-left" style={{ animationDelay: "0.5s" }}>
        <p>Pacífico Studio y Pacífico Products son marcas de Pacífico Holdings.</p>
        <p>Hecho en Manzanillo, Colima, México.</p>
      </footer>
    </div>
  );
}
