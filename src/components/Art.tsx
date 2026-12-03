/**
 * Ilustraciones de producto para lo que no tiene foto real:
 * mejor un dibujo honesto y animado que una foto generada.
 */

/** Tractio: una ruta que se recorre y lo que se registra en el viaje */
export function TractioArt({ compact = false }: { compact?: boolean }) {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-[radial-gradient(80%_90%_at_30%_100%,#12305f_0%,#0a1428_50%,#05070d_100%)]">
      {/* Retícula de mapa */}
      <div className="absolute inset-0 opacity-[0.18] [background-image:linear-gradient(rgba(255,255,255,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.35)_1px,transparent_1px)] [background-size:40px_40px]" />
      <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <path d="M40 210 C 110 200, 120 120, 190 125 S 300 70, 360 50" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="6" strokeLinecap="round" />
        <path
          d="M40 210 C 110 200, 120 120, 190 125 S 300 70, 360 50"
          fill="none"
          stroke="#3d8bff"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="10 12"
          className="route-dash"
        />
        <circle cx="40" cy="210" r="6" fill="#fff" />
        <circle cx="360" cy="50" r="14" fill="#3d8bff" className="route-pulse" />
        <circle cx="360" cy="50" r="6" fill="#3d8bff" />
      </svg>
      {compact ? null : (
        <ul className="absolute right-[6%] top-[38%] space-y-2 text-[12px] font-medium text-white sm:text-[14px]">
          {["Checklist de salida", "Diésel leído del ticket", "Casetas y facturas XML"].map((t, i) => (
            <li key={t} className="msg-in flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur" style={{ animationDelay: `${0.3 + i * 0.25}s` }}>
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#3d8bff] text-[10px] text-white">✓</span>
              {t}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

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
