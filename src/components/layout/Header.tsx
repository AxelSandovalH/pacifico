import Image from "next/image";
import Link from "next/link";
import { BotonAgenda } from "@/components/ui/Agenda";

export type Side = "studio" | "products";

/** Las dos puertas de Pacífico: cada una con su nombre, su página y su menú */
export const sides: Record<Side, { name: string; href: string; cta: string; links: { href: string; label: string }[] }> = {
  studio: {
    name: "Studio",
    href: "/studio",
    cta: "Agenda una llamada",
    links: [
      { href: "#caso", label: "Caso real" },
      { href: "#proceso", label: "Cómo trabajamos" },
      { href: "#nosotros", label: "Nosotros" },
    ],
  },
  products: {
    name: "Products",
    href: "/productos",
    cta: "Agenda tu demo",
    links: [
      { href: "#fleetnautic", label: "FleetNautic" },
      { href: "#tractio", label: "Tractio" },
      { href: "#patioyms", label: "PatioYMS" },
      { href: "#quickturno", label: "QuickTurno" },
      { href: "#xayac", label: "Xayac" },
      { href: "#procura", label: "Procura" },
    ],
  },
};

/**
 * Sub-navegación fija al estilo de las páginas empresariales de Apple:
 * barra delgada a todo lo ancho, nombre a la izquierda y una sola acción azul.
 * El selector Studio / Products deja cambiar de puerta sin volver al inicio.
 */
export function Header({ side }: { side: Side }) {
  const { name, links, cta } = sides[side];
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[#04060b]/70 text-mist backdrop-blur-xl backdrop-saturate-150">
      <div className="wrap flex h-14 items-center justify-between gap-4">
        <Link href="/" aria-label={`Pacífico ${name}, volver a elegir`} className="flex shrink-0 items-center gap-2.5">
          <Image src="/brand/logo-mark.png" alt="" width={64} height={64} className="h-6 w-6" priority />
          <span className="text-[17px] font-semibold tracking-tight">
            Pacífico <span className="font-normal text-mist/60">{name}</span>
          </span>
        </Link>
        <div className="flex items-center gap-7">
          <nav aria-label="Secciones" className="hidden items-center gap-7 lg:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-[13px] text-mist/80 transition hover:text-mist">
                {l.label}
              </a>
            ))}
          </nav>
          <nav aria-label="Pacífico Studio o Pacífico Products" className="hidden rounded-full bg-white/[0.06] p-0.5 ring-1 ring-white/10 sm:flex">
            {(Object.keys(sides) as Side[]).map((k) => {
              const on = k === side;
              return (
                <Link
                  key={k}
                  href={sides[k].href}
                  aria-current={on ? "page" : undefined}
                  className={`rounded-full px-3 py-1 text-[12px] font-medium transition ${on ? "bg-white text-black" : "text-mist/70 hover:text-mist"}`}
                >
                  {sides[k].name}
                </Link>
              );
            })}
          </nav>
          <BotonAgenda
            className="shrink-0 rounded-full bg-action px-4 py-1.5 text-[13px] font-medium text-white transition hover:bg-[#0077ed]"
          >
            {cta}
          </BotonAgenda>
        </div>
      </div>
    </header>
  );
}
