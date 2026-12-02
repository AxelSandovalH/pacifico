const links = [
  { href: "#productos", label: "Productos" },
  { href: "#servicios", label: "Servicios" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#proceso", label: "Proceso" },
];

export function Footer() {
  return (
    <footer className="bg-ink px-5 pb-8 pt-16 text-mist sm:px-8">
      <div className="flex flex-col justify-between gap-10 border-t border-white/10 pt-8 md:flex-row">
        <p className="label text-haze">© 2026 Pacífico — Los Cabos, México</p>
        <nav className="flex flex-wrap gap-6">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="label text-haze transition hover:text-mist">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#top" className="label text-haze transition hover:text-mist">
          Volver arriba ↑
        </a>
      </div>
      <p
        aria-hidden
        className="display mt-16 select-none text-center text-[22vw] leading-[0.8] text-navy-2/60"
      >
        Pacífico
      </p>
    </footer>
  );
}
