import { Logo } from "./Logo";

const currentYear = 2026;

const links = [
  { href: "#productos", label: "Productos" },
  { href: "#servicios", label: "Servicios" },
  { href: "#nosotros", label: "Quiénes somos" },
  { href: "#proceso", label: "Cómo trabajamos" },
  { href: "#contacto", label: "Contacto" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo />
          <p className="mt-3 text-sm text-muted">
            Software que opera negocios reales.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-foreground">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="text-xs text-muted md:text-right">
          <a
            href="mailto:contacto@somospacifico.tech"
            className="block text-sm text-foreground/80 hover:text-foreground"
          >
            contacto@somospacifico.tech
          </a>
          <p className="mt-2">
            &copy; {currentYear} Pacífico · Los Cabos, México
          </p>
        </div>
      </div>
    </footer>
  );
}
