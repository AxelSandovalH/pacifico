"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { BrandLockup } from "@/components/ui/BrandLockup";

/**
 * Pantalla de entrada al cargar el sitio, con el ritmo de la de QuickTurno: la
 * marca aparece creciendo en el centro y se queda un momento.
 * En la portada la marca no se va: es la misma del encabezado, así que viaja del
 * centro a su lugar mientras el fondo negro se desvanece y aparece la página.
 * En las demás páginas la marca sube y se desvanece y la cortina se va hacia
 * arriba. Viene en el HTML desde el servidor para que no se asome la página
 * antes; si el script no corre, el CSS la retira solo.
 */
export function SplashScreen() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const brand = el.querySelector<HTMLElement>("[data-splash-brand]");
    const curtain = el.querySelector<HTMLElement>("[data-splash-curtain]");
    const target = document.querySelector<HTMLElement>("[data-brand-target]");
    if (target) target.style.visibility = "hidden";

    const finish = () => {
      if (target) target.style.visibility = "";
      setDone(true);
    };
    const tl = gsap
      .timeline({ onComplete: finish })
      .fromTo(brand, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, ease: "back.out(1.4)" })
      .to({}, { duration: 0.8 });

    if (target && brand) {
      // Distancia del centro a su lugar en el encabezado, medida justo al salir
      const delta = () => {
        const from = brand.getBoundingClientRect();
        const to = target.getBoundingClientRect();
        return { x: to.left - from.left, y: to.top - from.top };
      };
      tl.to(brand, { x: () => delta().x, y: () => delta().y, duration: 1, ease: "power3.inOut" }).to(
        curtain,
        { opacity: 0, duration: 0.9, ease: "power2.inOut" },
        "<0.15",
      );
    } else {
      tl.to(brand, { y: -20, opacity: 0, duration: 0.45, ease: "power3.in" }).to(
        el,
        { yPercent: -100, duration: 0.7, ease: "power3.inOut" },
        "-=0.1",
      );
    }
    return () => {
      tl.kill();
      if (target) target.style.visibility = "";
    };
  }, []);

  if (done) return null;

  return (
    <div ref={root} aria-hidden className="splash pointer-events-none fixed inset-0 z-[9999] flex items-center justify-center">
      <div data-splash-curtain className="absolute inset-0 bg-ink" />
      <BrandLockup data-splash-brand className="relative opacity-0" />
    </div>
  );
}
