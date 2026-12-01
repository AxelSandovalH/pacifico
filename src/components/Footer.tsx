import { Logo } from "./Logo";

const currentYear = 2026;

export function Footer() {
  return (
    <footer className="border-t border-line/60 bg-ink-soft">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm text-muted">
              Dise&ntilde;amos y construimos software a la medida para
              empresas que necesitan moverse r&aacute;pido sin sacrificar
              calidad.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">
              Compa&ntilde;&iacute;a
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li>
                <a href="#servicios" className="hover:text-foreground">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#productos" className="hover:text-foreground">
                  Productos
                </a>
              </li>
              <li>
                <a href="#proceso" className="hover:text-foreground">
                  Proceso
                </a>
              </li>
              <li>
                <a href="#nosotros" className="hover:text-foreground">
                  Nosotros
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">
              Contacto
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li>
                <a
                  href="mailto:contacto@somospacifico.tech"
                  className="hover:text-foreground"
                >
                  contacto@somospacifico.tech
                </a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-foreground">
                  Agenda una llamada
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-line/60 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} Pac&iacute;fico Software
            Consultancy. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
