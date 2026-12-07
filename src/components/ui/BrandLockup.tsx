import Image from "next/image";

/**
 * Marca de Pacífico: la "P" arriba y el nombre debajo. La usan el encabezado de
 * la portada y la pantalla de carga, que es el mismo bloque y viaja del centro
 * a su lugar en la portada.
 */
export function BrandLockup(props: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span {...props} className={`flex flex-col items-center gap-2 sm:gap-3 ${props.className ?? ""}`}>
      <Image src="/brand/logo-mark.png" alt="" width={128} height={128} className="h-12 w-12 sm:h-16 sm:w-16" priority />
      <span className="text-[17px] font-semibold tracking-tight text-mist sm:text-[clamp(1.15rem,1.8vw,1.6rem)]">
        Pacífico <span className="font-medium text-mist/75">Software Consultancy</span>
      </span>
    </span>
  );
}
