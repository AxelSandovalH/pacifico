import Image from "next/image";

const links = [
  { href: "#productos", label: "Productos" },
  { href: "#servicios", label: "Servicios" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#proceso", label: "Proceso" },
];

/**
 * Barra flotante de cristal: se lee sobre cualquier sección sin taparla.
 */
export function Header() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 text-mist sm:px-5 sm:pt-4">
      <div className="pointer-events-auto mx-auto flex max-w-[1400px] items-center justify-between rounded-full border border-white/10 bg-[#04060b]/55 py-2 pl-4 pr-2 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)] backdrop-blur-xl backdrop-saturate-150">
        <a href="#top" aria-label="Pacífico, inicio" className="flex items-center gap-2.5">
          <Image src="/brand/logo-mark.png" alt="" width={64} height={64} className="h-7 w-7" priority />
          <span className="text-base font-semibold tracking-tight">Pacífico.</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-mist/70 transition hover:text-mist">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#contacto"
          className="rounded-full bg-mist px-4 py-2 text-sm font-medium text-ink transition hover:bg-sky hover:text-white"
        >
          Contacto
        </a>
      </div>
    </header>
  );
}
