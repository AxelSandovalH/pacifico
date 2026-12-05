import { OceanVideo } from "./OceanVideo";

export type Backdrop = "medusas" | "tortuga";

/**
 * Fondo del hero con video marino. Los clips están sobre negro puro y se mezclan
 * en modo "screen": el negro desaparece y solo queda el animal encendido.
 * En escritorio el titular va a la izquierda, así que los animales se corren a
 * la derecha y una sombra lateral cuida la lectura. En celular el texto queda
 * encima del animal y el video se apaga parejo.
 */
export function HeroBackdrop({ kind }: { kind: Backdrop }) {
  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-black">
      {kind === "medusas" ? (
        <>
          {/* En escritorio las dos a la derecha, una junto a la otra; en celular se turnan */}
          <OceanVideo
            name="medusa-naranja"
            className="jelly-turn absolute inset-0 h-full w-full object-cover lg:translate-x-[12%] lg:!opacity-100 lg:animate-none"
          />
          <OceanVideo
            name="medusa-azul"
            className="jelly-turn jelly-b absolute inset-0 h-full w-full object-cover lg:translate-x-[20%] lg:!opacity-100 lg:animate-none"
          />
        </>
      ) : (
        // La tortuga entra desde la derecha mirando hacia el titular; su orilla se desvanece
        <OceanVideo
          name="tortuga"
          className="absolute inset-y-0 right-0 h-full w-full object-cover object-[38%_50%] lg:w-[68%] lg:object-[60%_50%] lg:[mask-image:linear-gradient(to_right,transparent,black_35%)]"
        />
      )}
      <div className="absolute inset-0 bg-black/45 lg:bg-[linear-gradient(to_right,rgba(0,0,0,0.85)_0%,rgba(0,0,0,0.55)_30%,transparent_55%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
    </div>
  );
}
