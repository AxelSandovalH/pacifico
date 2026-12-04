import type { FormEvent, KeyboardEvent } from "react";
import { presets } from "@/content/solutions";
import { Icon } from "./icons";

/** Primera pantalla: la pregunta, la caja para escribir y los ejemplos */
export function Prompt({
  text,
  hint,
  onChange,
  onSubmit,
  onPreset,
}: {
  text: string;
  hint: boolean;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onPreset: (value: string) => void;
}) {
  function submit(e: FormEvent) {
    e.preventDefault();
    onSubmit();
  }
  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSubmit();
    }
  }

  return (
    <div className="mx-auto max-w-3xl py-4 sm:py-8">
      <div className="text-center">
        <span className="orb mx-auto flex h-14 w-14 items-center justify-center rounded-2xl text-white">
          <Icon name="spark" className="h-6 w-6" />
        </span>
        <h3 className="display mt-6 text-[28px] leading-[1.1] sm:text-[38px]">¿Cómo funciona tu negocio hoy?</h3>
        <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-haze sm:text-[17px]">
          Cuéntanos qué vendes, cómo te llegan los clientes y qué sigues haciendo a mano.
        </p>
      </div>

      <form onSubmit={submit} className="mt-8">
        <label htmlFor="tu-caso-texto" className="sr-only">
          Describe tu operación
        </label>
        <div className="prompt-box rounded-[22px] bg-black/40 ring-1 ring-white/10 transition duration-300">
          <textarea
            id="tu-caso-texto"
            value={text}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={onKeyDown}
            rows={3}
            maxLength={800}
            placeholder="Ej. Tenemos una flotilla de 10 camiones y llevamos los gastos en una libreta…"
            className="block w-full resize-none bg-transparent px-5 pt-5 text-[16px] leading-relaxed text-mist placeholder:text-haze/50 focus:outline-none sm:text-[17px]"
          />
          <div className="flex items-center justify-between gap-3 px-3 pb-3 pt-2">
            <span className={`pl-2 text-[12px] ${hint ? "text-[#ff8a96]" : "hidden text-haze/60 sm:inline"}`}>
              {hint ? "Cuéntanos un poco más de tu operación." : "Enter para enviar · Shift + Enter para otra línea"}
            </span>
            <button
              type="submit"
              className="group ml-auto flex items-center gap-2 whitespace-nowrap rounded-full bg-action py-2.5 pl-5 pr-2.5 text-[15px] font-medium text-white transition hover:bg-[#0077ed]"
            >
              Armar mi solución
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 transition group-hover:-translate-y-0.5">
                <Icon name="send" className="h-4 w-4" strokeWidth={2.2} />
              </span>
            </button>
          </div>
        </div>
      </form>

      <p className="mt-10 text-center text-[13px] text-haze">O empieza con un ejemplo</p>
      <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
        {presets.map((p) => (
          <li key={p.label} className="last:col-span-2 sm:last:col-span-1">
            <button
              type="button"
              onClick={() => onPreset(p.text)}
              style={{ ["--tone" as string]: p.color }}
              className="preset group flex h-full w-full flex-col items-start gap-3 rounded-2xl bg-white/[0.035] p-4 text-left ring-1 ring-white/[0.08] transition duration-300 hover:-translate-y-0.5"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl" style={{ color: p.color, background: `${p.color}1f` }}>
                <Icon name={p.icon} className="h-[18px] w-[18px]" />
              </span>
              <span>
                <span className="block text-[14px] font-medium leading-snug text-mist">{p.label}</span>
                <span className="mt-0.5 block text-[12px] text-haze">{p.hint}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
