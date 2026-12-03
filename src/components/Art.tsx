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

/** Evolucionamos: barras que crecen semana a semana */
export function EvolveArt() {
  const bars = [28, 36, 34, 48, 56, 54, 68, 82];
  return (
    <div aria-hidden className="absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_100%,#12305f_0%,#0a1428_55%,#05070d_100%)]">
      <div className="absolute inset-x-8 bottom-24 top-40 flex items-end gap-2">
        {bars.map((h, i) => (
          <span key={i} className="bar flex-1 rounded-t-md bg-[#3d8bff]" style={{ height: `${h}%`, opacity: 0.35 + i * 0.08, animationDelay: `${i * 0.08}s` }} />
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
const box = "absolute inset-x-8 bottom-24 top-36";

/** Entendemos: el proceso de hoy, con el paso donde se pierde tiempo marcado */
export function MapArt() {
  const steps = ["Llega el cliente", "Se cotiza", "Se agenda", "Se cobra"];
  return (
    <div aria-hidden className={stage}>
      <ol className={`${box} flex flex-col justify-center gap-3`}>
        {steps.map((s, i) => (
          <li key={s} className="relative">
            <span
              className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-[14px] font-medium ring-1 ${
                i === 2 ? "bg-[#f59e0b]/15 text-white ring-[#f59e0b]/60" : "bg-white/[0.06] text-white/85 ring-white/10"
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

/** Diseñamos: el boceto de la pantalla antes de programarla */
export function WireArt() {
  return (
    <div aria-hidden className={stage}>
      <div className={`${box} flex items-center`}>
        <div className="w-full overflow-hidden rounded-xl ring-1 ring-white/20">
          <div className="flex gap-1.5 border-b border-white/15 px-3 py-2.5">
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
          </div>
          <div className="flex gap-3 p-3">
            <div className="w-1/4 space-y-2">
              {[0, 1, 2, 3].map((k) => (
                <span key={k} className={`block h-2 rounded-full ${k === 1 ? "bg-[#3d8bff]" : "bg-white/20"}`} />
              ))}
            </div>
            <div className="flex-1 space-y-3">
              <span className="block h-3 w-2/3 rounded-full bg-white/40" />
              <div className="grid grid-cols-3 gap-2">
                {[0, 1, 2].map((k) => (
                  <span key={k} className="block h-12 rounded-lg border border-dashed border-white/30" />
                ))}
              </div>
              <span className="block h-16 rounded-lg border border-dashed border-white/30" />
              <span className="ml-auto block h-6 w-1/3 rounded-full bg-[#3d8bff]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Construimos: lo que se entrega cada semana */
export function WeeksArt() {
  const weeks = ["Reservas", "Cobros", "Calendario", "Reportes"];
  return (
    <div aria-hidden className={stage}>
      <ol className={`${box} flex flex-col justify-center gap-2.5`}>
        {weeks.map((w, i) => (
          <li
            key={w}
            className="chain-step flex items-center justify-between rounded-xl bg-white/[0.06] px-4 py-2.5 text-[14px] font-medium text-white ring-1 ring-white/10"
            style={{ animationDelay: `${i * 0.6}s` }}
          >
            <span className="flex items-baseline gap-3">
              <span className="text-[12px] text-white/70">Semana {i + 1}</span>
              {w}
            </span>
            <span className="chain-check flex h-5 w-5 items-center justify-center rounded-full bg-[#3d8bff] text-[11px] text-white" style={{ animationDelay: `${i * 0.6}s` }}>
              ✓
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Integraciones: tu sistema al centro, conectado con lo que ya usas */
export function HubArt() {
  const spokes = [
    { t: "SAT", x: 18, y: 18 },
    { t: "WhatsApp", x: 82, y: 18 },
    { t: "Bancos", x: 18, y: 82 },
    { t: "Pagos", x: 82, y: 82 },
  ];
  return (
    <div aria-hidden className={stage}>
      <div className={box}>
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
          {spokes.map((s) => (
            <line key={s.t} x1="50" y1="50" x2={s.x} y2={s.y} stroke="rgba(255,255,255,0.25)" strokeWidth="0.6" strokeDasharray="2 2" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-[#3d8bff] text-center text-[13px] leading-tight font-semibold text-white shadow-[0_0_40px_rgba(61,139,255,0.5)]">
          Tu sistema
        </span>
        {spokes.map((s) => (
          <span
            key={s.t}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] font-medium text-white ring-1 ring-white/20 backdrop-blur"
            style={{ left: `${s.x}%`, top: `${s.y}%` }}
          >
            {s.t}
          </span>
        ))}
      </div>
    </div>
  );
}
