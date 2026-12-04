import Image from "next/image";

const links = [
  { href: "#productos", label: "Productos" },
  { href: "#tu-caso", label: "Arma tu solución" },
  { href: "#proceso", label: "Cómo trabajamos" },
  { href: "#nosotros", label: "Nosotros" },
];

/**
 * Sub-navegación fija al estilo de las páginas empresariales de Apple:
 * barra delgada a todo lo ancho, nombre a la izquierda y una sola acción azul.
 */
export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[#04060b]/70 text-mist backdrop-blur-xl backdrop-saturate-150">
      <div className="wrap flex h-14 items-center justify-between">
        <a href="#top" aria-label="Pacífico, inicio" className="flex items-center gap-2.5">
          <Image src="/brand/logo-mark.png" alt="" width={64} height={64} className="h-6 w-6" priority />
          <span className="text-[17px] font-semibold tracking-tight">Pacífico</span>
        </a>
        <div className="flex items-center gap-7">
          <nav className="hidden items-center gap-7 md:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-[13px] text-mist/80 transition hover:text-mist">
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="#contacto"
            className="rounded-full bg-action px-4 py-1.5 text-[13px] font-medium text-white transition hover:bg-[#0077ed]"
          >
            Contáctanos
          </a>
        </div>
      </div>
    </header>
  );
}
