/**
 * Ilustraciones de producto para lo que no tiene foto real:
 * mejor un dibujo honesto y animado que una foto generada.
 */

/** Evolucionamos: barras que crecen semana a semana */
export function EvolveArt() {
  const bars = [28, 36, 34, 48, 56, 54, 68, 82];
  return (
    <div aria-hidden className="p-anim absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_100%,#12305f_0%,#0a1428_55%,#05070d_100%)]">
      <div className="absolute inset-x-8 bottom-16 top-36 flex flex-col">
        <span className="p-pop inline-block self-start rounded-xl bg-white/[0.06] px-3.5 py-2.5 ring-1 ring-white/10">
          <span className="block text-[20px] font-semibold leading-none text-white">+180%</span>
          <span className="mt-1 block text-[11px] text-white/60">uso en 6 meses</span>
        </span>
        <div className="mt-4 flex flex-1 items-end gap-2">
          {bars.map((h, i) => (
            <span key={i} className="p-bar flex-1 rounded-t-md bg-[#3d8bff]" style={{ height: `${h}%`, opacity: 0.35 + i * 0.08, animationDelay: `${i * 0.12}s` }} />
          ))}
        </div>
        <div className="mt-3 flex justify-between text-[11px] font-medium text-white/80">
          <span>Semana 1</span>
          <span>Semana 8</span>
        </div>
      </div>
    </div>
  );
}

/* ─── Cómo trabajamos: un dibujo por etapa, todos sobre el mismo fondo azul ─── */

const stage = "absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_100%,#12305f_0%,#0a1428_55%,#05070d_100%)]";
const box = "absolute inset-x-8 bottom-20 top-36";

/** Entendemos: un vistazo al día de hoy, y el proceso donde se atora */
export function MapArt() {
  const stats = [
    { n: "12", l: "Citas hoy" },
    { n: "3", l: "Pendientes" },
  ];
  const steps = ["Llega el cliente", "Se cotiza", "Se agenda", "Se cobra"];
  return (
    <div aria-hidden className={`p-anim ${stage}`}>
      <div className={`${box} flex flex-col`}>
        <div className="flex shrink-0 gap-2.5">
          {stats.map((s, i) => (
            <span key={s.l} className="p-pop flex-1 rounded-xl bg-white/[0.06] px-3.5 py-2.5 ring-1 ring-white/10" style={{ animationDelay: `${i * 0.2}s` }}>
              <span className="block text-[20px] font-semibold leading-none text-white">{s.n}</span>
              <span className="mt-1 block text-[11px] text-white/60">{s.l}</span>
            </span>
          ))}
        </div>
        <ol className="mt-4 flex flex-1 flex-col justify-center gap-2.5">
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
    </div>
  );
}

/** Diseñamos: un flujo de reserva real, de principio a fin */
export function WireArt() {
  const services = [
    { n: "Consulta", d: "30 min", p: "$300" },
    { n: "Limpieza", d: "60 min", p: "$550", active: true },
    { n: "Urgencia", d: "20 min", p: "$250" },
  ];
  const days = ["L", "M", "M", "J", "V", "S", "D"];
  return (
    <div aria-hidden className={`p-anim ${stage}`}>
      <div className={`${box} flex flex-col gap-3`}>
        <div className="flex shrink-0 items-center gap-2 text-[11px] font-medium text-white/50">
          <span className="rounded-full bg-[#3d8bff]/20 px-2.5 py-1 text-[#8ab4ff]">1 Servicio</span>
          <span className="h-px flex-1 bg-white/10" />
          <span>2 Fecha</span>
          <span className="h-px flex-1 bg-white/10" />
          <span>3 Pago</span>
        </div>
        <div className="flex flex-1 flex-col justify-center gap-2">
          {services.map((s, i) => (
            <span
              key={s.n}
              className={`p-pop flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[13px] ring-1 ${
                s.active ? "bg-[#3d8bff]/15 text-white ring-[#3d8bff]/50" : "bg-white/[0.05] text-white/75 ring-white/10"
              }`}
              style={{ animationDelay: `${0.15 + i * 0.15}s` }}
            >
              <span className="font-medium">{s.n}</span>
              <span className="text-white/50">{s.d}</span>
              <span className="font-semibold">{s.p}</span>
            </span>
          ))}
        </div>
        <div className="flex shrink-0 gap-1.5">
          {days.map((d, i) => (
            <span
              key={i}
              className={`p-pop flex h-8 flex-1 items-center justify-center rounded-lg text-[12px] ${i === 3 ? "bg-[#3d8bff] text-white" : "bg-white/[0.06] text-white/60"}`}
              style={{ animationDelay: `${0.6 + i * 0.05}s` }}
            >
              {d}
            </span>
          ))}
        </div>
        <span className="relative mt-1 block h-9 w-full shrink-0">
          <span className="p-press flex h-full w-full items-center justify-center rounded-full bg-[#3d8bff] text-[13px] font-semibold text-white">Confirmar y pagar</span>
          <svg viewBox="0 0 16 16" className="p-cursor absolute bottom-[-10px] right-3 h-5 w-5 drop-shadow" fill="white">
            <path d="M2 1l11 6.5-4.6 1.2L6.5 14z" stroke="#0a1428" strokeWidth="1" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </div>
  );
}

/** Construimos: lo que se entrega cada semana, palomeado en orden */
export function WeeksArt() {
  const stats = [
    { n: "4", l: "Semanas" },
    { n: "100%", l: "En producción" },
  ];
  const weeks = ["Reservas", "Cobros", "Calendario", "Reportes"];
  return (
    <div aria-hidden className={`p-anim ${stage}`}>
      <div className={`${box} flex flex-col`}>
        <div className="flex shrink-0 gap-2.5">
          {stats.map((s, i) => (
            <span key={s.l} className="p-pop flex-1 rounded-xl bg-white/[0.06] px-3.5 py-2.5 ring-1 ring-white/10" style={{ animationDelay: `${i * 0.2}s` }}>
              <span className="block text-[20px] font-semibold leading-none text-white">{s.n}</span>
              <span className="mt-1 block text-[11px] text-white/60">{s.l}</span>
            </span>
          ))}
        </div>
        <ol className="mt-4 flex flex-1 flex-col justify-center gap-2.5">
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
