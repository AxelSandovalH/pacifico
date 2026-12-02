/**
 * Ilustración de interfaz (no captura real) de los módulos de Papillon ERP.
 * Son decorativas: aria-hidden, el texto real está fuera.
 */

function Window({ children, title, className = "" }: { children: React.ReactNode; title: string; className?: string }) {
  return (
    <div
      aria-hidden
      className={`overflow-hidden rounded-2xl border border-white/10 bg-[#0c0d11] text-left shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-white/[0.07] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 text-[11px] text-white/40">{title}</span>
      </div>
      {children}
    </div>
  );
}

export function ModulesMock() {
  const mods = [
    "Reservas", "Flota", "Tripulación", "Mantenimiento", "Finanzas", "Inventario",
    "Compras", "Nómina", "Clientes", "Proveedores", "Reportes", "Facturación",
    "Bancos", "Comisiones", "Combustible", "Documentos",
  ];
  return (
    <Window title="Papillon ERP · Módulos" className="w-full">
      <div className="grid grid-cols-3 gap-2 p-5 sm:grid-cols-4">
        {mods.map((m, i) => (
          <span
            key={m}
            className={`rounded-lg px-2.5 py-2 text-center text-[11px] ${
              i % 5 === 0 ? "bg-sky/20 text-white" : "bg-white/[0.04] text-white/65"
            }`}
          >
            {m}
          </span>
        ))}
        <span className="col-span-full mt-1 text-center text-[11px] text-white/40">+ 12 módulos más</span>
      </div>
    </Window>
  );
}
