import { OceanVideo } from "./OceanVideo";

export type Backdrop = "medusas" | "tortuga";

/** Orilla que se deshace en el negro: el animal queda flotando, sin marco */
const fade = "[mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,black_40%,transparent_100%)]";

/**
 * Fondo del hero con video marino, de pantalla completa. Los clips están sobre
 * negro puro y se mezclan en modo "screen": el negro desaparece y solo queda el
 * animal encendido.
 *
 * Medusas (Studio): el titular va al centro y las medusas en las orillas, la
 * naranja a la derecha y la azul, más chica y lejos, a la izquierda. Más abajo
 * en la página nadan otra vez (ver JellyPass). Tortuga (Products): entra por la
 * derecha y el texto va abajo a la izquierda.
 */
export function HeroBackdrop({ kind }: { kind: Backdrop }) {
  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-black">
      {kind === "medusas" ? (
        <>
          {/* Naranja: pegada a la orilla derecha (en celular, arriba a la derecha) */}
          <div
            className={`absolute right-[-34%] top-[2%] h-[46%] w-[95%] sm:right-[-14%] sm:top-[0%] sm:h-[70%] sm:w-[60%] lg:right-[-6%] lg:top-[-4%] lg:h-[108%] lg:w-[40%] ${fade}`}
          >
            <OceanVideo name="medusa-naranja" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          {/* Azul: más chica y lejos, en la orilla izquierda (en celular, abajo a la izquierda) */}
          <div
            className={`absolute bottom-[8%] left-[-30%] h-[26%] w-[80%] opacity-75 blur-[1px] sm:bottom-auto sm:left-[-12%] sm:top-[10%] sm:h-[40%] sm:w-[46%] lg:left-[-5%] lg:top-[8%] lg:h-[50%] lg:w-[30%] ${fade}`}
          >
            <OceanVideo name="medusa-azul" className="absolute inset-0 h-full w-full object-cover object-[58%_46%]" />
          </div>
        </>
      ) : (
        <OceanVideo
          name="tortuga"
          className="absolute inset-y-0 right-0 h-full w-full object-cover object-[38%_40%] lg:w-[72%] lg:object-[60%_50%] lg:[mask-image:linear-gradient(to_right,transparent,black_30%)]"
        />
      )}
      {/* Sombra detrás del texto (al centro en Studio, abajo a la izquierda en
          Products) y fundido al resto de la página */}
      <div
        className={`absolute inset-0 ${
          kind === "medusas"
            ? "bg-[radial-gradient(ellipse_48%_34%_at_50%_52%,rgba(0,0,0,0.7),transparent_75%)]"
            : "bg-[radial-gradient(ellipse_70%_55%_at_0%_100%,rgba(0,0,0,0.85),transparent_70%)]"
        }`}
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
    </div>
  );
}
