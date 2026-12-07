"use client";

import { useEffect, useRef, useState } from "react";
import { BotonAgenda } from "@/components/ui/Agenda";
import { salpicarBoton } from "@/components/ui/salpicar";
import "./ChatFlotante.css";

/**
 * Chat flotante con el asistente de Pacífico (vía /api/chat), el mismo widget
 * "Con tecnología de QuickTurno" de axelsandoval.dev. La salida es la agenda.
 */

type Mensaje = { role: "assistant" | "user"; content: string };

const SALUDO =
  "Hola, soy el asistente de Pacífico. Funciono con QuickTurno. Puedo contarte qué hacemos, qué productos tenemos y ayudarte a agendar una llamada. ¿Qué necesita tu negocio?";
const SUGERENCIAS = ["Quiero cotizar un sistema", "¿Qué productos tienen?", "¿Qué es QuickTurno?"];
const MAX_PREGUNTAS = 8;
const CLAVE_CHAT = "pacifico-chat:v1";
const CLAVE_GLOBO = "pacifico-chat-globo";
const MORADO_QT = "#7c3aed"; // el morado de QuickTurno (--qt en el CSS)

export function ChatFlotante() {
  const [abierto, setAbierto] = useState(false);
  const [mensajes, setMensajes] = useState<Mensaje[]>([{ role: "assistant", content: SALUDO }]);
  const [texto, setTexto] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [nota, setNota] = useState("");
  const [globo, setGlobo] = useState(false);
  const [globoSale, setGloboSale] = useState(false);
  const [enPie, setEnPie] = useState(false);
  const lista = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const preguntas = mensajes.filter((m) => m.role === "user").length;
  const agotado = preguntas >= MAX_PREGUNTAS;

  /** Cerrar el globo con la ×: ya no vuelve a salir en esta sesión */
  function quitarGlobo() {
    setGlobo(false);
    try {
      sessionStorage.setItem(CLAVE_GLOBO, "1");
    } catch {}
  }

  async function enviar(contenido: string) {
    const pregunta = contenido.trim();
    if (!pregunta || enviando || agotado) return;
    const historial: Mensaje[] = [...mensajes, { role: "user", content: pregunta }];
    setMensajes(historial);
    setTexto("");
    setEnviando(true);
    setNota("");
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: historial.slice(1) }),
      });
      if (res.status === 429) return setNota("El asistente llegó a su límite por hoy. Agenda una llamada y lo platicamos.");
      if (!res.ok) throw new Error(String(res.status));
      const { reply } = (await res.json()) as { reply: string };
      setMensajes([...historial, { role: "assistant", content: reply }]);
    } catch {
      setNota("No pude responder ahora. Agenda una llamada y lo platicamos.");
    } finally {
      setEnviando(false);
    }
  }

  // La conversación se conserva mientras dure la pestaña.
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        const guardado = JSON.parse(sessionStorage.getItem(CLAVE_CHAT) ?? "null");
        if (Array.isArray(guardado) && guardado.length > 1) setMensajes(guardado);
      } catch {}
    }, 0);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (mensajes.length > 1) {
      try {
        sessionStorage.setItem(CLAVE_CHAT, JSON.stringify(mensajes));
      } catch {}
    }
  }, [mensajes]);

  // Globo de invitación: sale a los 6 s y luego cada 30 s, se queda 6 s y se va
  // con su animación. No sale con el chat abierto ni si lo cerraron con la ×.
  useEffect(() => {
    if (abierto) return;
    const timers: number[] = [];
    let ciclo = 0;
    const mostrar = () => {
      try {
        if (sessionStorage.getItem(CLAVE_GLOBO) === "1") return;
      } catch {}
      setGloboSale(false);
      setGlobo(true);
      timers.push(window.setTimeout(() => setGloboSale(true), 6000));
      timers.push(
        window.setTimeout(() => {
          setGlobo(false);
          setGloboSale(false);
        }, 6000 + 350),
      );
    };
    timers.push(
      window.setTimeout(() => {
        mostrar();
        ciclo = window.setInterval(mostrar, 30000);
      }, 6000),
    );
    return () => {
      timers.forEach(clearTimeout);
      clearInterval(ciclo);
      setGlobo(false);
      setGloboSale(false);
    };
  }, [abierto]);

  // El botón se aparta cuando se ve el pie de página.
  useEffect(() => {
    const pie = document.querySelector("footer[data-pie]");
    if (!pie) return;
    const observador = new IntersectionObserver(([e]) => setEnPie(e.isIntersecting), { threshold: 0.05 });
    observador.observe(pie);
    return () => observador.disconnect();
  }, []);

  useEffect(() => {
    lista.current?.scrollTo({ top: lista.current.scrollHeight });
  }, [mensajes, enviando, abierto]);

  useEffect(() => {
    if (!abierto) return;
    const cerrar = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAbierto(false);
    };
    document.addEventListener("keydown", cerrar);
    return () => document.removeEventListener("keydown", cerrar);
  }, [abierto]);

  return (
    <div className={`waf font-sans${!abierto && enPie ? " waf-hide" : ""}`}>
      {abierto && (
        <div className="sc sc-qt" data-lenis-prevent role="dialog" aria-label="Asistente de Pacífico">
          <div className="qtc-head sc-head">
            <span className="qtc-av sc-av" aria-hidden>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/qt-logo.svg" alt="" width={18} height={22} />
            </span>
            <div>
              <strong>Asistente de Pacífico</strong>
              <small>
                Con tecnología de{" "}
                <a href="https://www.quickturno.app" target="_blank" rel="noopener noreferrer">
                  QuickTurno
                </a>
              </small>
            </div>
            <button type="button" className="sc-x" onClick={() => setAbierto(false)} aria-label="Cerrar chat">
              ×
            </button>
          </div>

          <div className="qtc-body sc-body" ref={lista} aria-live="polite">
            {mensajes.map((m, i) => (
              <div key={i} className={`qtc-m qtc-${m.role}`}>
                {m.content}
              </div>
            ))}
            {enviando && (
              <div className="qtc-m qtc-assistant qtc-typing" aria-label="Escribiendo">
                <i />
                <i />
                <i />
              </div>
            )}
          </div>

          {mensajes.length === 1 && (
            <div className="qtc-chips">
              {SUGERENCIAS.map((s) => (
                <button key={s} type="button" onClick={() => enviar(s)}>
                  {s}
                </button>
              ))}
            </div>
          )}
          {(nota || agotado) && (
            <p className="qtc-note" role="status">
              {nota || "Hasta aquí llega el asistente. Agenda una llamada y seguimos con el equipo."}
            </p>
          )}
          {!agotado && (
            <form
              className="qtc-form"
              onSubmit={(e) => {
                e.preventDefault();
                void enviar(texto);
              }}
            >
              <input
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                placeholder="Escribe tu mensaje..."
                aria-label="Escribe tu mensaje..."
                maxLength={400}
                disabled={enviando}
                autoComplete="off"
              />
              <button type="submit" disabled={enviando || !texto.trim()}>
                Enviar
              </button>
            </form>
          )}

          <div className="sc-foot">
            <BotonAgenda className="sc-cta">Agenda una llamada</BotonAgenda>
            {!agotado && preguntas > 0 && (
              <small>
                {MAX_PREGUNTAS - preguntas} {MAX_PREGUNTAS - preguntas === 1 ? "mensaje restante" : "mensajes restantes"}
              </small>
            )}
          </div>
        </div>
      )}

      {!abierto && globo && (
        <div className={`waf-bubble${globoSale ? " waf-bubble-out" : ""}`} role="status">
          <button type="button" className="waf-x" onClick={quitarGlobo} aria-label="Cerrar">
            ×
          </button>
          <button
            type="button"
            className="waf-bubble-btn"
            onClick={() => {
              if (boton.current) salpicarBoton(boton.current, MORADO_QT);
              setAbierto(true);
            }}
          >
            ¿Tienes dudas? Pregúntale al asistente
          </button>
        </div>
      )}

      <button
        ref={boton}
        type="button"
        className={`${abierto ? "" : "waf-destello "}relative grid size-[58px] cursor-pointer place-items-center rounded-full border border-white/15 bg-zinc-900/80 text-white shadow-lg shadow-black/50 backdrop-blur-md transition-colors hover:border-white/40`}
        aria-label={abierto ? "Cerrar chat" : "Abrir chat"}
        aria-expanded={abierto}
        onClick={(e) => {
          salpicarBoton(e.currentTarget, MORADO_QT);
          setAbierto(!abierto);
        }}
      >
        {abierto ? (
          <span className="waf-close" aria-hidden>
            ×
          </span>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/assets/qt-logo.svg" alt="" width={22} height={27} className="opacity-90" />
        )}
      </button>
    </div>
  );
}
