"use client";

import { useEffect, useState } from "react";

/**
 * Demo de QuickTurno: eliges un giro y la conversación de WhatsApp se escribe
 * sola, mensaje por mensaje, como la vería tu cliente.
 */

type Msg = { from: "client" | "bot"; text: string };

const scripts: Record<string, { business: string; msgs: Msg[] }> = {
  Barbería: {
    business: "Barbería Central",
    msgs: [
      { from: "client", text: "¿Tienen espacio mañana para un corte?" },
      { from: "bot", text: "¡Hola! Mañana tengo 11:00, 13:30 y 17:00 con Carlos. ¿Cuál te acomoda?" },
      { from: "client", text: "La de 13:30" },
      { from: "bot", text: "Listo, quedó agendada. Te mando un recordatorio un día antes." },
    ],
  },
  Dental: {
    business: "Consultorio Dental",
    msgs: [
      { from: "client", text: "Quiero agendar una limpieza" },
      { from: "bot", text: "Claro. Tengo jueves 10:00 o viernes 16:30. ¿Cuál prefieres?" },
      { from: "client", text: "Viernes" },
      { from: "bot", text: "Agendado el viernes 16:30. Para confirmar, aquí está el link del anticipo." },
    ],
  },
  Restaurante: {
    business: "Taquería La Esquina",
    msgs: [
      { from: "client", text: "¿Me mandan 3 de pastor y una horchata?" },
      { from: "bot", text: "Con gusto. Son $165. ¿Para recoger o a domicilio?" },
      { from: "client", text: "Para recoger" },
      { from: "bot", text: "Tu pedido estará listo en 15 minutos. ¡Gracias!" },
    ],
  },
  Spa: {
    business: "Spa Serenity",
    msgs: [
      { from: "client", text: "¿Tienen masaje relajante esta semana?" },
      { from: "bot", text: "Sí. Miércoles 12:00 o sábado 10:00, 60 minutos. ¿Te aparto alguno?" },
      { from: "client", text: "Sábado porfa" },
      { from: "bot", text: "Apartado el sábado 10:00. Te esperamos." },
    ],
  },
};

const giros = Object.keys(scripts);

export function ChatDemo() {
  const [giro, setGiro] = useState(giros[0]);
  const [shown, setShown] = useState(0);
  const script = scripts[giro];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setShown(script.msgs.length), 0);
      return () => clearTimeout(t);
    }
    const timers = script.msgs.map((_, i) => setTimeout(() => setShown(i + 1), 500 + i * 1300));
    return () => timers.forEach(clearTimeout);
  }, [script]);

  const pick = (g: string) => {
    setShown(0);
    setGiro(g);
  };

  const typing = shown < script.msgs.length && script.msgs[shown]?.from === "bot";

  return (
    <div>
      <div role="tablist" aria-label="Elige un giro" className="flex flex-wrap gap-2">
        {giros.map((g) => (
          <button
            key={g}
            role="tab"
            aria-selected={g === giro}
            onClick={() => pick(g)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              g === giro ? "bg-[#7c3aed] text-white" : "bg-white/[0.06] text-mist/70 hover:bg-white/10 hover:text-mist"
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="mt-6 overflow-hidden rounded-[28px] border border-white/10 bg-[#0b141a] shadow-[0_40px_120px_-30px_rgba(124,58,237,0.45)]">
        <div className="flex items-center gap-3 bg-[#1f2c33] px-5 py-3.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#7c3aed] text-sm font-semibold text-white">
            {script.business[0]}
          </span>
          <div>
            <p className="text-[15px] font-semibold text-white">{script.business}</p>
            <p className="text-xs text-emerald-400">{typing ? "escribiendo…" : "en línea"}</p>
          </div>
        </div>
        <div aria-live="polite" className="flex min-h-[340px] flex-col gap-2.5 p-5 text-[15px] leading-snug">
          {script.msgs.slice(0, shown).map((m, i) => (
            <p
              key={`${giro}-${i}`}
              className={`msg-in max-w-[82%] rounded-2xl px-3.5 py-2.5 ${
                m.from === "client"
                  ? "self-start rounded-tl-md bg-[#1f2c33] text-white/90"
                  : "self-end rounded-tr-md bg-[#005c4b] text-white"
              }`}
            >
              {m.text}
            </p>
          ))}
          {typing ? (
            <span className="self-end rounded-2xl rounded-tr-md bg-[#005c4b] px-4 py-3" aria-hidden>
              <span className="typing-dot" />
              <span className="typing-dot [animation-delay:.15s]" />
              <span className="typing-dot [animation-delay:.3s]" />
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
