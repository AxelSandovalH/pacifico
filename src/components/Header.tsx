import Link from "next/link";
import { Logo } from "./Logo";

const links = [
  { href: "#servicios", label: "Servicios" },
  { href: "#productos", label: "Productos" },
  { href: "#proceso", label: "Proceso" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#contacto", label: "Contacto" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-ink/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link href="#top" aria-label="Pacífico Software Consultancy" className="shrink-0">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#contacto"
          className="shrink-0 whitespace-nowrap rounded-full bg-foreground px-4 py-2 text-xs font-medium text-ink transition hover:opacity-90 sm:px-5 sm:text-sm"
        >
          Agenda una llamada
        </a>
      </div>
    </header>
  );
}
