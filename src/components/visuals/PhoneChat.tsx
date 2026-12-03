"use client";

import { useEffect, useRef, useState } from "react";

/** Conversación de ejemplo (ilustrativa) que se vuelve a escribir mientras se ve */
const messages: { me?: boolean; t: string }[] = [
  { t: "¿Tienen espacio mañana?" },
  { me: true, t: "Tengo 11:00 y 13:30. ¿Cuál te acomoda?" },
  { t: "La de 13:30" },
  { me: true, t: "Listo, quedó agendada. ✓" },
];

/** QuickTurno en miniatura: un teléfono con WhatsApp agendando solo */
export function PhoneChat() {
  const root = useRef<HTMLDivElement>(null);
  const [round, setRound] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting) timer = window.setInterval(() => setRound((r) => r + 1), 7000);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, []);

  return (
    <div ref={root} className="absolute inset-x-0 bottom-0 top-8 flex justify-center">
      <div className="flex h-[110%] w-[70%] flex-col overflow-hidden rounded-[30px] bg-[#0b141a] p-1.5 shadow-[0_30px_60px_rgba(0,0,0,0.6)] ring-1 ring-white/15 transition-transform duration-[1.6s] ease-out group-hover:scale-[1.03]">
        <div className="flex items-center gap-2 rounded-t-[24px] bg-[#1f2c34] px-3 pb-2.5 pt-4">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#7c3aed] text-[11px] font-semibold text-white">B</span>
          <span className="leading-tight">
            <span className="block text-[11px] font-semibold text-white">Barbería Central</span>
            <span className="block text-[10px] text-[#8ee6c4]">en línea</span>
          </span>
        </div>
        <div key={round} className="flex flex-col gap-1.5 px-2.5 pt-3 text-[11px] leading-snug" aria-hidden>
          {messages.map((m, k) => (
            <span
              key={k}
              className={`msg-in block max-w-[88%] rounded-xl px-2.5 py-1.5 ${m.me ? "ml-auto rounded-tr-sm bg-[#005c4b] text-white" : "rounded-tl-sm bg-[#202c33] text-white/90"}`}
              style={{ animationDelay: `${0.4 + k * 0.8}s` }}
            >
              {m.t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
