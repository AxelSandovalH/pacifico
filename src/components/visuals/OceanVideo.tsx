import type { CSSProperties } from "react";

/**
 * Video de fondo marino sobre negro puro: en silencio, en loop y sin controles.
 * Cada clip vive en `public/assets/oceano/<name>.webm|.mp4` con su `<name>-poster.webp`.
 * Es decorativo, así que no lleva subtítulos y queda oculto para lectores de pantalla.
 */
export function OceanVideo({
  name,
  className = "",
  style,
  autoPlay = true,
}: {
  name: string;
  className?: string;
  style?: CSSProperties;
  /** Apagado cuando otro componente decide cuándo reproducirlo */
  autoPlay?: boolean;
}) {
  const base = `/assets/oceano/${name}`;
  return (
    <video
      aria-hidden
      tabIndex={-1}
      autoPlay={autoPlay}
      muted
      loop
      playsInline
      preload={autoPlay ? "auto" : "metadata"}
      poster={`${base}-poster.webp`}
      className={`ocean-video ${className}`}
      style={style}
    >
      <source src={`${base}.webm`} type="video/webm" />
      <source src={`${base}.mp4`} type="video/mp4" />
    </video>
  );
}
