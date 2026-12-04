import { contactEmail } from "@/content/site";
import { solutionSummary, type Solution } from "@/lib/solution";
import { TextLink } from "@/components/ui/Links";
import { Icon } from "./icons";

/**
 * La propuesta: qué productos, qué cambia (hoy contra con Pacífico), cómo
 * fluiría la operación y con qué se conecta. Cada pieza entra en orden.
 */
export function Proposal({ text, solution, onEdit, onReset }: { text: string; solution: Solution; onEdit: () => void; onReset: () => void }) {
  const { products, fixes, flow, integrations } = solution;
  // Orden de entrada de cada pieza (0.07 s entre una y otra)
  const at = (i: number) => ({ animationDelay: `${0.07 * i}s` });
  const p = products.length;
  const f = fixes.length;
  const changesAt = 4 + p;
  const flowAt = changesAt + f + 1;
  const ctaAt = flowAt + flow.length + 1;
  const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent("Quiero platicar mi caso")}&body=${encodeURIComponent(solutionSummary(text, solution))}`;

  return (
    <div>
      {/* Lo que contó, con opción de corregirlo */}
      <div className="bp-in flex flex-col gap-4 rounded-2xl bg-white/[0.035] p-4 ring-1 ring-white/[0.07] sm:flex-row sm:items-center sm:gap-6 sm:p-5" style={at(0)}>
        <div className="min-w-0 flex-1">
          <p className="text-[12px] font-semibold uppercase tracking-wider text-haze">Tu operación</p>
          <p className="mt-1 line-clamp-2 text-[15px] leading-relaxed text-mist/85">“{text}”</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={onEdit} className="flex items-center gap-1.5 rounded-full bg-white/[0.07] px-4 py-2.5 text-[13px] font-medium text-mist/90 transition hover:bg-white/[0.12]">
            <Icon name="edit" className="h-3.5 w-3.5" />
            Editar
          </button>
          <button type="button" onClick={onReset} className="rounded-full px-4 py-2.5 text-[13px] font-medium text-haze transition hover:text-mist">
            Probar otro caso
          </button>
        </div>
      </div>

      {/* Encabezado de la propuesta y los productos */}
      <div className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-[1fr_1.15fr] lg:items-end lg:gap-12">
        <div>
          <p className="bp-in label text-sky" style={at(1)}>
            Propuesta para tu operación
          </p>
          <h3 className="bp-in display mt-3 text-[34px] leading-[1.05] sm:text-[46px]" style={at(2)}>
            {products.map((p, k) => (
              <span key={p.id}>
                {k > 0 ? <span className="text-white/30"> + </span> : null}
                <span className="prop-name" style={{ ["--c" as string]: p.color }}>
                  {p.name}
                </span>
              </span>
            ))}
          </h3>
          <p className="bp-in mt-4 max-w-md text-[15px] leading-relaxed text-haze sm:text-[17px]" style={at(3)}>
            Esto armaríamos con nuestros productos a partir de lo que nos contaste.
          </p>
        </div>
        <ul className={`grid gap-3 ${products.length > 1 ? "sm:grid-cols-2" : ""} ${products.length > 2 ? "lg:grid-cols-3" : ""}`}>
          {products.map((p, k) => (
            <li key={p.id} className="bp-in" style={at(4 + k)}>
              <a
                href={p.href}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white/[0.04] p-5 ring-1 ring-white/[0.08] transition duration-300 hover:-translate-y-0.5 hover:ring-white/20"
              >
                <span aria-hidden className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-40 blur-2xl transition group-hover:opacity-70" style={{ background: p.color }} />
                <span aria-hidden className="h-1 w-8 rounded-full" style={{ background: p.color }} />
                <span className="mt-4 text-[19px] font-semibold tracking-tight text-white">{p.name}</span>
                <span className="mt-1 text-[14px] leading-snug text-haze">{p.line}</span>
                <span className="mt-4 text-[13px] font-medium" style={{ color: p.color }}>
                  {p.id === "medida" ? "Cómo lo construimos ›" : "Conocer producto ›"}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Hoy contra con Pacífico */}
      <Part title="Lo que cambia" style={at(changesAt)}>
        <div className="overflow-hidden rounded-2xl ring-1 ring-white/[0.08]">
          <div className="hidden grid-cols-[1fr_44px_1fr] bg-white/[0.03] px-5 py-3 text-[12px] font-semibold uppercase tracking-wider text-haze sm:grid">
            <span>Hoy</span>
            <span />
            <span>Con Pacífico</span>
          </div>
          <ul className="divide-y divide-white/[0.06]">
            {fixes.map((f, k) => (
              <li key={f.module} className="bp-in grid items-center gap-2 px-5 py-4 sm:grid-cols-[1fr_44px_1fr] sm:gap-0" style={at(changesAt + 1 + k)}>
                <span className="flex items-start gap-3 text-[14px] leading-snug text-haze sm:text-[15px]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ff4d5e]/12 text-[#ff8a96]">
                    <Icon name="x" className="h-3 w-3" strokeWidth={2.6} />
                  </span>
                  {f.pain}
                </span>
                <span aria-hidden className="hidden justify-center text-white/25 sm:flex">
                  <Icon name="arrow" className="h-4 w-4" />
                </span>
                <span className="flex items-start gap-3 pl-8 text-[14px] font-medium leading-snug text-mist sm:pl-0 sm:text-[15px]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-black" style={{ background: f.color }}>
                    <Icon name="check" className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {f.module}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Part>

      {/* El flujo, de izquierda a derecha en escritorio */}
      <Part title="Así fluiría tu operación" style={at(flowAt)}>
        <ol className="relative grid gap-5 lg:auto-cols-fr lg:grid-flow-col lg:gap-4">
          <span aria-hidden className="absolute left-[19px] right-[19px] top-[19px] hidden h-px overflow-hidden bg-white/10 lg:block">
            <span className="flow-run absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-sky to-transparent" />
          </span>
          <span aria-hidden className="bp-line absolute bottom-5 left-[19px] top-5 w-px bg-gradient-to-b from-sky/60 to-white/10 lg:hidden" style={at(flowAt)} />
          {flow.map((step, k) => (
            <li key={step} className="bp-in relative flex items-start gap-4 lg:flex-col lg:gap-4" style={at(flowAt + 1 + k)}>
              <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0a101c] text-[13px] font-semibold tabular-nums text-sky ring-1 ring-sky/40 shadow-[0_0_24px_-6px_rgba(91,147,255,0.6)]">
                {String(k + 1).padStart(2, "0")}
              </span>
              <span className="pt-2.5 text-[14px] leading-snug text-mist/90 lg:pt-0 lg:pr-2">{step}</span>
            </li>
          ))}
        </ol>
      </Part>

      {/* Cierre: conexiones y siguiente paso */}
      <div className="bp-in relative isolate mt-12 overflow-hidden rounded-3xl p-6 ring-1 ring-white/[0.08] sm:p-9" style={at(ctaAt)}>
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(70%_120%_at_0%_100%,rgba(4,87,234,0.35)_0%,transparent_60%),radial-gradient(50%_90%_at_100%_0%,rgba(45,212,191,0.14)_0%,transparent_60%)]" />
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            {integrations.length > 0 ? (
              <>
                <p className="text-[12px] font-semibold uppercase tracking-wider text-haze">Se conecta con</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {integrations.map((t) => (
                    <li key={t} className="rounded-full bg-white/[0.08] px-3.5 py-1.5 text-[13px] font-medium text-mist/90 ring-1 ring-white/10">
                      {t}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
            <p className={`t-card ${integrations.length > 0 ? "mt-7" : ""}`}>¿Lo armamos para tu negocio?</p>
            <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-haze">
              Te mandamos esta propuesta y la ajustamos contigo a tu operación real.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={mailto} className="whitespace-nowrap rounded-full bg-white px-6 py-3 text-[15px] font-medium text-black transition hover:bg-white/90">
              Quiero esto para mi negocio
            </a>
            <TextLink href="#contacto">Agenda una llamada</TextLink>
          </div>
        </div>
      </div>
      <p className="bp-in mt-5 text-center text-[12px] text-haze/70" style={at(ctaAt + 1)}>
        Propuesta de ejemplo armada con nuestros productos. Los detalles se definen contigo.
      </p>
    </div>
  );
}

function Part({ title, style, children }: { title: string; style: React.CSSProperties; children: React.ReactNode }) {
  return (
    <div className="mt-12">
      <p className="bp-in mb-4 text-[12px] font-semibold uppercase tracking-wider text-haze" style={style}>
        {title}
      </p>
      {children}
    </div>
  );
}
