/**
 * Divide un titular en palabras para animarlas (ver Motion y .hero-word).
 * Cada parte puede ir en la serif itálica para resaltar una idea.
 */
export type Part = string | { t: string; serif?: boolean; muted?: boolean };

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
        const serif = typeof part !== "string" && part.serif;
        const muted = typeof part !== "string" && part.muted;
        return text
          .split(" ")
          .filter(Boolean)
          .map((word, wi) => {
            const delay = heroIndexStart !== undefined ? { animationDelay: `${0.15 + i++ * 0.07}s` } : undefined;
            return (
              <span
                key={`${pi}-${wi}`}
                className="inline-block overflow-hidden pb-[0.08em] align-bottom"
              >
                <span
                  className={`w-in inline-block ${heroIndexStart !== undefined ? "hero-word" : ""} ${
                    serif ? "serif text-sky" : ""
                  } ${muted ? "text-haze" : ""}`}
                  style={delay}
                >
                  {word}
                </span>
                {" "}
              </span>
            );
          });
      })}
    </>
  );
}
