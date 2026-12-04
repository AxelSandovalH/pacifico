/** Pie de página con directorio, al estilo de apple.com: texto pequeño, columnas claras. */

const columns: { title: string; links: { label: string; href: string; ext?: boolean }[] }[] = [
  {
    title: "Productos",
    links: [
      { label: "FleetNautic", href: "https://www.fleetnautic.com", ext: true },
      { label: "Tractio", href: "https://www.tractio.com.mx", ext: true },
      { label: "QuickTurno", href: "https://www.quickturno.app", ext: true },
      { label: "Xayac", href: "https://www.xayac.com", ext: true },
      { label: "Procura", href: "https://www.procuraos.app", ext: true },
      { label: "Cabo Rico", href: "https://www.caboricotours.com", ext: true },
    ],
  },
  {
    title: "Soluciones",
    links: [
      { label: "Sistemas de negocio", href: "#proceso" },
      { label: "Reservas y pagos", href: "#proceso" },
      { label: "Automatización", href: "#proceso" },
      { label: "Apps y hardware", href: "#proceso" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Nosotros", href: "#nosotros" },
      { label: "Cómo trabajamos", href: "#proceso" },
      { label: "Caso Papillon Yachts", href: "https://www.papillonyachts.com", ext: true },
    ],
  },
  {
    title: "Contacto",
    links: [
      { label: "contacto@somospacifico.tech", href: "mailto:contacto@somospacifico.tech" },
      { label: "Manzanillo, Colima", href: "#contacto" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-[#0b0c0f] text-xs text-haze">
      <div className="wrap py-12">
        <div className="grid gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="font-semibold text-mist/90">{c.title}</p>
              <ul className="mt-3 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      {...(l.ext ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                      className="transition hover:text-mist hover:underline"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="flex flex-col justify-between gap-3 pt-6 sm:flex-row">
          <p>Copyright © 2026 Pacífico. Todos los derechos reservados.</p>
          <p>Orgullosamente manzanillenses · Hecho en Manzanillo, Colima, México.</p>
        </div>
      </div>
    </footer>
  );
}
