import Image from "next/image";
import type { Shot } from "@/content/site";

/** Foto con su texto abajo, sin caja: el estilo editorial de los capítulos */
export function ShotCard({ shot, color }: { shot: Shot; color: string }) {
  return (
    <li data-fade>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-card">
        <Image src={shot.src} alt={shot.alt} fill quality={90} sizes="(min-width: 1024px) 390px, (min-width: 768px) 33vw, 100vw" className="object-cover" />
      </div>
      <p className="mt-5 text-sm font-semibold" style={{ color }}>
        {shot.label}
      </p>
      <p className="mt-1.5 max-w-[34ch] text-[17px] leading-snug text-mist/85">{shot.text}</p>
    </li>
  );
}
