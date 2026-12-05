import { OceanVideo } from "./OceanVideo";

export type Backdrop = "medusas" | "tortuga";

/** Orilla que se deshace en el negro: el animal queda flotando, sin marco */
const fade = "[mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,black_40%,transparent_100%)]";

/**
 * Fondo del hero con video marino. Los clips están sobre negro puro y se mezclan
 * en modo "screen": el negro desaparece y solo queda el animal encendido.
 *
 * Medusas: una a cada lado del titular centrado, la naranja abajo a la izquierda
 * y la azul arriba a la derecha, más lejos. Tortuga: entra por la derecha y el
 * titular va a la izquierda.
 */
export function HeroBackdrop({ kind }: { kind: Backdrop }) {
  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-black">
      {kind === "medusas" ? (
        <>
          <div
            className={`absolute left-[-28%] top-[6%] h-[60%] w-[85%] sm:left-[-12%] sm:w-[55%] lg:left-[-5%] lg:top-[4%] lg:h-[100%] lg:w-[36%] ${fade}`}
          >
            <OceanVideo name="medusa-naranja" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div
            className={`absolute bottom-[4%] right-[-26%] h-[42%] w-[80%] opacity-85 sm:right-[-10%] sm:w-[50%] lg:bottom-auto lg:right-[-5%] lg:top-[2%] lg:h-[72%] lg:w-[34%] ${fade}`}
          >
            <OceanVideo name="medusa-azul" className="absolute inset-0 h-full w-full object-cover object-[72%_42%]" />
          </div>
          {/* Sombra suave detrás del titular para que se lea sobre los tentáculos */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_50%_50%,rgba(0,0,0,0.6),transparent_100%)]" />
        </>
      ) : (
        <>
          <OceanVideo
            name="tortuga"
            className="absolute inset-y-0 right-0 h-full w-full object-cover object-[38%_50%] lg:w-[68%] lg:object-[60%_50%] lg:[mask-image:linear-gradient(to_right,transparent,black_35%)]"
          />
          <div className="absolute inset-0 bg-black/50 lg:bg-transparent lg:bg-[linear-gradient(to_right,rgba(0,0,0,0.9)_0%,rgba(0,0,0,0.45)_28%,transparent_46%)]" />
        </>
      )}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-ink" />
    </div>
  );
}
