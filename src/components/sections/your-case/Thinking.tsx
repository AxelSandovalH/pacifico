import { Icon } from "./icons";

const steps = ["Leyendo tu operación", "Detectando lo que te frena", "Eligiendo los productos", "Armando el flujo de trabajo"];

/** Mientras se arma la propuesta: lo que escribió y el análisis paso a paso */
export function Thinking({ text, stepMs }: { text: string; stepMs: number }) {
  return (
    <div className="mx-auto max-w-2xl py-4 sm:py-8">
      <p className="msg-in ml-auto w-fit max-w-[90%] whitespace-pre-line rounded-[20px] rounded-tr-md bg-action px-5 py-3.5 text-[15px] leading-relaxed text-white">
        {text}
      </p>
      <div className="msg-in mt-8 flex items-start gap-4" style={{ animationDelay: "0.2s" }}>
        <span className="orb is-busy flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white">
          <Icon name="spark" className="h-5 w-5" />
        </span>
        <ol className="flex-1 space-y-3 pt-1.5" aria-label="Armando tu solución">
          {steps.map((s, i) => {
            const delay = `${0.3 + (i * stepMs) / 1000}s`;
            return (
              <li key={s} className="bp-in flex items-center gap-3 text-[15px] text-mist/90" style={{ animationDelay: delay }}>
                <span className="relative flex h-5 w-5 items-center justify-center">
                  <span className="think-spin absolute inset-0 rounded-full border-2 border-white/15 border-t-sky" style={{ animationDelay: delay }} />
                  <span className="think-check absolute inset-0 flex items-center justify-center rounded-full bg-sky text-white" style={{ animationDelay: `${0.3 + ((i + 1) * stepMs) / 1000}s` }}>
                    <Icon name="check" className="h-3 w-3" strokeWidth={3} />
                  </span>
                </span>
                {s}…
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
