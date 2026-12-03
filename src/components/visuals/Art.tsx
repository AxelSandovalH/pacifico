/**
 * Ilustraciones de producto para lo que no tiene foto real:
 * mejor un dibujo honesto y animado que una foto generada.
 */

/** Procura: la cadena requisición → orden → CFDI → pago, que se va validando */
export function ProcuraArt() {
  const steps = ["Requisición", "Orden de compra", "Factura CFDI", "Pago conciliado"];
  return (
    <div aria-hidden className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(70%_80%_at_50%_100%,#4a3206_0%,#1a1204_50%,#070502_100%)]">
      <ol className="w-[min(78%,340px)] space-y-3">
        {steps.map((s, i) => (
          <li key={s} className="chain-step flex items-center justify-between rounded-2xl bg-white/[0.07] px-4 py-3 text-[14px] font-medium text-white ring-1 ring-white/10 sm:text-[16px]" style={{ animationDelay: `${i * 0.6}s` }}>
            <span className="flex items-center gap-3">
              <span className="text-[12px] text-white/70">{String(i + 1).padStart(2, "0")}</span>
              {s}
            </span>
            <span className="chain-check flex h-6 w-6 items-center justify-center rounded-full bg-[#f59e0b] text-[12px] text-black" style={{ animationDelay: `${i * 0.6}s` }}>
              ✓
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Pasos que se van validando uno tras otro, en el color de cada producto */
function Chain({ steps, bg, color, glow }: { steps: { k: string; v: string }[]; bg: string; color: string; glow: string }) {
  return (
    <div aria-hidden className="absolute inset-0 flex items-center justify-center" style={{ background: bg }}>
      <ol className="w-[min(80%,360px)]">
        {steps.map((s, i) => (
          <li key={s.k} className="relative pb-3 last:pb-0">
            <div
              className="chain-step flex items-center justify-between gap-4 rounded-2xl bg-white/[0.07] px-4 py-3 ring-1 ring-white/10"
              style={{ animationDelay: `${i * 0.6}s`, ["--chain" as string]: glow }}
            >
              <span className="min-w-0">
                <span className="block text-[11px] font-semibold uppercase tracking-wider" style={{ color }}>{s.k}</span>
                <span className="block truncate text-[14px] font-medium text-white sm:text-[15px]">{s.v}</span>
              </span>
              <span className="chain-check flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[12px] text-black" style={{ animationDelay: `${i * 0.6}s`, background: color }}>
                ✓
              </span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * FleetNautic: una reserva se vuelve salida, con barco y tripulación, y su ingreso
 * queda en los reportes. Ejemplo ilustrativo, no datos de un cliente.
 */
export function FleetArt() {
  return (
    <Chain
      bg="radial-gradient(70% 80% at 50% 100%,#0b4a44 0%,#051a18 50%,#020706 100%)"
      color="#2dd4bf"
      glow="rgba(45, 212, 191, 0.16)"
      steps={[
        { k: "Reserva", v: "Pesca deportiva · 6 personas" },
        { k: "Salida", v: "Sábado 7:00 · Yate asignado" },
        { k: "Tripulación", v: "Capitán y 2 marineros" },
        { k: "Ingreso", v: "En reportes, MXN y USD" },
      ]}
    />
  );
}

/** Tractio: un viaje junta checklist, gastos y facturas hasta dar su utilidad. Ilustrativo. */
export function TractioArt() {
  return (
    <Chain
      bg="radial-gradient(70% 80% at 50% 100%,#0a2a66 0%,#06122b 50%,#02050c 100%)"
      color="#5b93ff"
      glow="rgba(91, 147, 255, 0.16)"
      steps={[
        { k: "Viaje", v: "Monterrey → Laredo" },
        { k: "Checklist", v: "Salida y regreso, con fotos" },
        { k: "Gastos", v: "Diésel y casetas, por foto" },
        { k: "Utilidad", v: "Ingreso menos gastos, al cierre" },
      ]}
    />
  );
}

/** Evolucionamos: barras que crecen semana a semana */
export function EvolveArt() {
  const bars = [28, 36, 34, 48, 56, 54, 68, 82];
  return (
    <div aria-hidden className="p-anim absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_100%,#12305f_0%,#0a1428_55%,#05070d_100%)]">
      <div className="absolute inset-x-8 bottom-24 top-40 flex items-end gap-2">
        {bars.map((h, i) => (
          <span key={i} className="p-bar flex-1 rounded-t-md bg-[#3d8bff]" style={{ height: `${h}%`, opacity: 0.35 + i * 0.08, animationDelay: `${i * 0.12}s` }} />
        ))}
      </div>
      <div className="absolute inset-x-8 bottom-16 flex justify-between text-[11px] font-medium text-white/80">
        <span>Semana 1</span>
        <span>Semana 8</span>
      </div>
    </div>
  );
}

/* ─── Cómo trabajamos: un dibujo por etapa, todos sobre el mismo fondo azul ─── */

const stage = "absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_100%,#12305f_0%,#0a1428_55%,#05070d_100%)]";
const box = "absolute inset-x-8 bottom-20 top-36";

/** Entendemos: el proceso de hoy aparece paso a paso y el que se atora late */
export function MapArt() {
  const steps = ["Llega el cliente", "Se cotiza", "Se agenda", "Se cobra"];
  return (
    <div aria-hidden className={`p-anim ${stage}`}>
      <ol className={`${box} flex flex-col justify-center gap-3`}>
        {steps.map((s, i) => (
          <li key={s} className="p-step relative" style={{ animationDelay: `${i * 0.35}s` }}>
            <span
              className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-[14px] font-medium ring-1 ${
                i === 2 ? "p-ring bg-[#f59e0b]/15 text-white ring-[#f59e0b]/60" : "bg-white/[0.06] text-white/85 ring-white/10"
              }`}
            >
              {s}
              {i === 2 ? <span className="text-[12px] font-semibold text-[#fbbf24]">Aquí se atora</span> : null}
            </span>
            {i < steps.length - 1 ? <span className="absolute -bottom-3 left-6 h-3 w-px bg-white/25" /> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Diseñamos: el boceto se dibuja solo y el cursor prueba el botón */
export function WireArt() {
  return (
    <div aria-hidden className={`p-anim ${stage}`}>
      <div className={`${box} flex items-center`}>
        <div className="relative w-full overflow-hidden rounded-xl ring-1 ring-white/20">
          <div className="flex gap-1.5 border-b border-white/15 px-3 py-2.5">
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
          </div>
          <div className="flex gap-3 p-3">
            <div className="w-1/4 space-y-2">
              {[0, 1, 2, 3].map((k) => (
                <span key={k} className={`p-draw block h-2 rounded-full ${k === 1 ? "bg-[#3d8bff]" : "bg-white/20"}`} style={{ animationDelay: `${k * 0.12}s` }} />
              ))}
            </div>
            <div className="flex-1 space-y-3">
              <span className="p-draw block h-3 w-2/3 rounded-full bg-white/40" style={{ animationDelay: "0.3s" }} />
              <div className="grid grid-cols-3 gap-2">
                {[0, 1, 2].map((k) => (
                  <span key={k} className="p-pop block h-12 rounded-lg border border-dashed border-white/30" style={{ animationDelay: `${0.45 + k * 0.15}s` }} />
                ))}
              </div>
              <span className="p-pop block h-16 rounded-lg border border-dashed border-white/30" style={{ animationDelay: "0.9s" }} />
              <span className="relative ml-auto block h-6 w-1/3">
                <span className="p-press block h-full w-full rounded-full bg-[#3d8bff]" />
                <svg viewBox="0 0 16 16" className="p-cursor absolute bottom-[-10px] right-3 h-5 w-5 drop-shadow" fill="white">
                  <path d="M2 1l11 6.5-4.6 1.2L6.5 14z" stroke="#0a1428" strokeWidth="1" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Construimos: lo que se entrega cada semana, palomeado en orden */
export function WeeksArt() {
  const weeks = ["Reservas", "Cobros", "Calendario", "Reportes"];
  return (
    <div aria-hidden className={`p-anim ${stage}`}>
      <ol className={`${box} flex flex-col justify-center gap-2.5`}>
        {weeks.map((w, i) => (
          <li
            key={w}
            className="p-week flex items-center justify-between rounded-xl px-4 py-2.5 text-[14px] font-medium text-white ring-1 ring-white/10"
            style={{ animationDelay: `${i * 0.7}s` }}
          >
            <span className="flex items-baseline gap-3">
              <span className="text-[12px] text-white/70">Semana {i + 1}</span>
              {w}
            </span>
            <span className="p-check flex h-5 w-5 items-center justify-center rounded-full bg-[#3d8bff] text-[11px] text-white" style={{ animationDelay: `${i * 0.7}s` }}>
              ✓
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Integraciones: los datos viajan por las líneas hacia tu sistema */
export function HubArt() {
  const spokes = [
    { t: "SAT", x: 18, y: 18 },
    { t: "WhatsApp", x: 82, y: 18 },
    { t: "Bancos", x: 18, y: 82 },
    { t: "Pagos", x: 82, y: 82 },
  ];
  return (
    <div aria-hidden className={`p-anim ${stage}`}>
      <div className={box}>
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
          {spokes.map((s) => (
            <line
              key={s.t}
              className="p-flow"
              x1={s.x}
              y1={s.y}
              x2="50"
              y2="50"
              stroke="rgba(120,170,255,0.6)"
              strokeWidth="1.5"
              strokeDasharray="3 5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
        <span className="p-pulse absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-[#3d8bff] text-center text-[13px] font-semibold leading-tight text-white">
          Tu sistema
        </span>
        {spokes.map((s, i) => (
          <span
            key={s.t}
            className="p-float absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] font-medium text-white ring-1 ring-white/20 backdrop-blur"
            style={{ left: `${s.x}%`, top: `${s.y}%`, animationDelay: `${i * 0.4}s` }}
          >
            {s.t}
          </span>
        ))}
      </div>
    </div>
  );
}
