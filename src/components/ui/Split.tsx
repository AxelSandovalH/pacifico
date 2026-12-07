import { Fragment } from "react";

/**
 * Divide un titular en palabras para animarlas (ver Motion y .hero-word).
 * Cada parte puede ir en azul (accent) o en gris (muted) para marcar jerarquía.
 */
export type Part = string | { t: string; accent?: boolean; muted?: boolean; grad?: boolean };

export function Split({
  parts,
  heroIndexStart,
}: {
  parts: Part[];
  /** Si se pasa, anima al cargar (hero) en lugar de con el scroll */
  heroIndexStart?: number;
}) {
  let i = heroIndexStart ?? 0;
  return (
    <>
      {parts.flatMap((part, pi) => {
        const text = typeof part === "string" ? part : part.t;
        const accent = typeof part !== "string" && part.accent;
        const muted = typeof part !== "string" && part.muted;
        const grad = typeof part !== "string" && part.grad;
        return text
          .split(" ")
          .filter(Boolean)
          .map((word, wi) => {
            const delay = heroIndexStart !== undefined ? { animationDelay: `${0.15 + i++ * 0.07}s` } : undefined;
            // La puntuación final cuelga fuera de la palabra: no ocupa ancho y no
            // descentra el titular. La máscara recorta solo arriba y abajo.
            const m = word.match(/^(.+?)([.,;:!?…]+)$/);
            return (
              <Fragment key={`${pi}-${wi}`}>
              <span
                className={`inline-block pb-[0.08em] align-bottom ${m ? "[clip-path:inset(0_-1em_0_0)]" : "overflow-hidden"}`}
              >
                <span
                  className={`w-in inline-block ${grad ? "text-grad" : heroIndexStart !== undefined ? "hero-word" : ""} ${
                    accent ? "text-sky" : ""
                  } ${muted ? "text-haze" : ""}`}
                  // El espaciado de letras de la última letra no cuenta para centrar (ver --track)
                  style={{ ...delay, marginRight: "calc(-1 * var(--track, 0em))" }}
                >
                  {m ? (
                    <>
                      {m[1]}
                      <span className="inline-block w-0">{m[2]}</span>
                    </>
                  ) : (
                    word
                  )}
                </span>
              </span>{" "}
              </Fragment>
            );
          });
      })}
    </>
  );
}
