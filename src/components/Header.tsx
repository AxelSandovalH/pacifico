import Image from "next/image";

const links = [
  { href: "#productos", label: "Productos" },
  { href: "#servicios", label: "Servicios" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#proceso", label: "Proceso" },
];

/**
 * Barra fija con un degradado oscuro para que se lea sobre cualquier sección.
 */
export function Header() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-ink/80 via-ink/40 to-transparent text-mist">
      <div className="flex items-center justify-between px-5 py-5 sm:px-8">
        <a
          href="#top"
          aria-label="Pacífico, inicio"
          className="pointer-events-auto flex items-center gap-2.5"
        >
          <Image
            src="/brand/logo-mark.png"
            alt=""
            width={64}
            height={64}
            className="h-7 w-7"
            priority
          />
          <span className="text-lg font-semibold tracking-tight">Pacífico.</span>
        </a>
        <nav className="pointer-events-auto hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="label opacity-70 transition hover:opacity-100">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#contacto"
          className="label pointer-events-auto rounded-full border border-white/40 px-4 py-2 transition hover:border-sky hover:bg-sky hover:text-white"
        >
          Contacto ↗
        </a>
      </div>
    </header>
  );
}
