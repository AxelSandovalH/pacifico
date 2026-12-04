"use client";

import { useEffect, useRef, useState } from "react";
import { buildSolution, type Solution } from "@/lib/solution";
import { scrollToElement } from "@/lib/scroll";
import { Section, SectionHead } from "@/components/ui/Section";
import { Prompt } from "./Prompt";
import { Thinking } from "./Thinking";
import { Proposal } from "./Proposal";

/**
 * "Tu caso": el prospecto cuenta cómo opera y ve al momento una propuesta
 * armada con nuestros productos. Vive dentro de una ventana tipo app con tres
 * momentos: la pregunta, el análisis y la propuesta.
 */

type Phase = "idle" | "thinking" | "done";

const STEP_MS = 420;
const THINK_MS = STEP_MS * 4 + 500;
const TYPE_MS = 12;
const status: Record<Phase, string> = { idle: "Listo para escucharte", thinking: "Analizando tu operación", done: "Propuesta lista" };

export function YourCase() {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [result, setResult] = useState<{ id: number; text: string; solution: Solution | null } | null>(null);
  const [hint, setHint] = useState(false);
  const timers = useRef<number[]>([]);
  const runs = useRef(0);
  const frame = useRef<HTMLDivElement>(null);

  const clearTimers = () => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  const bringIntoView = () => {
    const el = frame.current;
    if (el && el.getBoundingClientRect().top < 0) scrollToElement(el, -80);
  };

  function run(value: string) {
    const v = value.trim();
    if (v.length < 12) {
      setHint(true);
      return;
    }
    clearTimers();
    setHint(false);
    const id = ++runs.current;
    setResult({ id, text: v, solution: null });
    setPhase("thinking");
    timers.current.push(
      window.setTimeout(() => {
        const solution = buildSolution(v);
        setResult({ id, text: v, solution });
        // Sin coincidencias, vuelve a la pregunta con una pista
        setPhase(solution ? "done" : "idle");
        setHint(!solution);
        bringIntoView();
      }, THINK_MS),
    );
  }

  /** Escribe el ejemplo letra por letra y lo envía */
  function typePreset(value: string) {
    clearTimers();
    setHint(false);
    for (let i = 1; i <= value.length; i++) {
      timers.current.push(window.setTimeout(() => setText(value.slice(0, i)), i * TYPE_MS));
    }
    timers.current.push(window.setTimeout(() => run(value), value.length * TYPE_MS + 300));
  }

  return (
    <Section id="tu-caso" labelledBy="tu-caso-t">
      <SectionHead
        id="tu-caso-t"
        label="Tu caso"
        title="Cuéntanos tu operación. Te mostramos tu sistema."
        aside="Escríbelo como se lo contarías a alguien de confianza. Al momento te armamos una propuesta con nuestros productos."
      />
      <div className="wrap mt-14 md:mt-16" data-nobuild>
        <div ref={frame} className="glow-frame">
          <div className="relative isolate overflow-hidden rounded-[29px] bg-[#07090e]">
            <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(4,87,234,0.22)_0%,transparent_70%)]" />
            <div aria-hidden className="grid-dots absolute inset-0 -z-10 opacity-60" />

            {/* Barra de la ventana */}
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] px-5 py-3.5 sm:px-6">
              <span aria-hidden className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </span>
              <span className="hidden text-[13px] font-medium text-mist/70 sm:block">Arquitecto de soluciones · Pacífico</span>
              <span className="flex items-center gap-2 text-[12px] text-haze" aria-live="polite">
                <span className={`h-1.5 w-1.5 rounded-full ${phase === "thinking" ? "animate-pulse bg-sky" : phase === "done" ? "bg-[#2dd4bf]" : "bg-[#2dd4bf]/70"}`} />
                {status[phase]}
              </span>
            </div>

            <div className="px-5 py-8 sm:px-10 sm:py-12 lg:px-14">
              {phase === "done" && result?.solution ? (
                <Proposal
                  key={result.id}
                  text={result.text}
                  solution={result.solution}
                  onEdit={() => {
                    setText(result.text);
                    setPhase("idle");
                  }}
                  onReset={() => {
                    setText("");
                    setPhase("idle");
                  }}
                />
              ) : phase === "thinking" && result ? (
                <Thinking key={result.id} text={result.text} stepMs={STEP_MS} />
              ) : (
                <Prompt
                  text={text}
                  hint={hint}
                  onChange={(v) => {
                    clearTimers();
                    setText(v);
                  }}
                  onSubmit={() => run(text)}
                  onPreset={typePreset}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
