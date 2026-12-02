// Pequeñas maquetas de interfaz (solo decorativas) para la sección de servicios.

function Frame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div
      aria-hidden
      className="rounded-xl border border-white/10 bg-[#111] p-4 text-[11px] text-white/80 shadow-2xl shadow-black/30"
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="font-semibold text-white">{title}</span>
        <span className="flex gap-1">
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
        </span>
      </div>
      {children}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-white/5 p-2.5">
      <div className="text-[9px] uppercase tracking-wider text-white/45">{label}</div>
      <div className="mt-1 text-lg font-semibold text-white">{value}</div>
    </div>
  );
}

const statusColor: Record<string, string> = {
  Confirmado: "bg-emerald-500/15 text-emerald-300",
  "En curso": "bg-sky-500/15 text-sky-300",
  Pendiente: "bg-amber-500/15 text-amber-300",
};

export function DashboardMockup() {
  const bars = [40, 65, 52, 80, 95, 70, 58];
  const rows = [
    { id: "A-104", time: "09:30", status: "Confirmado" },
    { id: "B-217", time: "12:00", status: "En curso" },
    { id: "C-088", time: "16:30", status: "Pendiente" },
  ];
  return (
    <Frame title="Operación · Hoy">
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Salidas" value="12" />
        <Stat label="Ocupación" value="84%" />
        <Stat label="Pendientes" value="3" />
      </div>
      <div className="mt-3 grid grid-cols-[1.1fr_1fr] gap-3">
        <div className="rounded-lg bg-white/5 p-2.5">
          <div className="text-white/45">Salidas por día</div>
          <div className="mt-2 flex h-16 items-end gap-1.5">
            {bars.map((h, i) => (
              <div
                key={i}
                className={`flex-1 rounded-sm ${i === 4 ? "bg-accent" : "bg-white/20"}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
        <div className="space-y-1.5">
          {rows.map((r) => (
            <div
              key={r.id}
              className="flex items-center justify-between rounded-md bg-white/5 px-2 py-1.5"
            >
              <span className="font-mono text-white">{r.id}</span>
              <span className="text-white/50">{r.time}</span>
              <span className={`rounded px-1.5 py-0.5 text-[9px] ${statusColor[r.status]}`}>
                {r.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export function BookingMockup() {
  const services = [
    { name: "Corte", meta: "45 min · $350" },
    { name: "Color", meta: "90 min · $900", active: true },
    { name: "Barba", meta: "30 min · $200" },
  ];
  return (
    <Frame title="Reservar">
      <div className="mb-3 flex items-center gap-2 text-[10px]">
        {["Servicio", "Fecha", "Pago"].map((s, i) => (
          <span key={s} className="flex items-center gap-1.5">
            <span
              className={`flex h-4 w-4 items-center justify-center rounded-full ${
                i < 2 ? "bg-accent text-black" : "bg-white/15"
              }`}
            >
              {i + 1}
            </span>
            {s}
            {i < 2 && <span className="text-white/25">—</span>}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          {services.map((s) => (
            <div
              key={s.name}
              className={`rounded-md border px-2 py-1.5 ${
                s.active ? "border-accent/70 bg-accent/10" : "border-white/10 bg-white/5"
              }`}
            >
              <div className="font-medium text-white">{s.name}</div>
              <div className="text-white/45">{s.meta}</div>
            </div>
          ))}
        </div>
        <div className="flex flex-col rounded-lg bg-white/5 p-2.5">
          <div className="text-emerald-300">● Confirmación por WhatsApp</div>
          <div className="mt-2 space-y-1 text-white/60">
            <div className="flex justify-between"><span>Servicio</span><span className="text-white">Color</span></div>
            <div className="flex justify-between"><span>Cuándo</span><span className="text-white">Jue 17 · 11:30</span></div>
            <div className="flex justify-between"><span>Anticipo</span><span className="text-white">$300</span></div>
          </div>
          <div className="mt-auto rounded-md bg-accent py-1.5 text-center font-semibold text-black">
            Confirmar y pagar
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function ErpMockup() {
  const modules = ["Operación", "Reservas", "Flota", "Personal", "Finanzas", "Reportes"];
  const activity = [
    { label: "Reserva confirmada", time: "09:12" },
    { label: "Pago registrado", time: "09:40" },
    { label: "Mantenimiento programado", time: "10:05" },
    { label: "Nuevo cliente", time: "10:31" },
  ];
  return (
    <Frame title="Operación · Semana">
      <div className="grid grid-cols-[auto_1fr] gap-3">
        <div className="space-y-1 pr-2">
          {modules.map((m, i) => (
            <div
              key={m}
              className={`rounded px-2 py-1 ${i === 0 ? "bg-white/10 text-white" : "text-white/45"}`}
            >
              {m}
            </div>
          ))}
        </div>
        <div>
          <div className="grid grid-cols-3 gap-2">
            <Stat label="Salidas hoy" value="12" />
            <Stat label="Por cobrar" value="7" />
            <Stat label="En turno" value="9" />
          </div>
          <div className="mt-2 rounded-lg bg-white/5 p-2.5">
            <div className="mb-1.5 text-white/45">Actividad</div>
            {activity.map((a) => (
              <div key={a.label} className="flex justify-between py-0.5">
                <span>{a.label}</span>
                <span className="text-white/40">{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}
