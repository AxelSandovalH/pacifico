"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * Pantalla de entrada al cargar el sitio, con el mismo ritmo que la de QuickTurno:
 * el logo aparece creciendo, se queda un momento, sube y se desvanece, y la
 * cortina negra se va hacia arriba. Viene en el HTML desde el servidor para que
 * no se asome la página antes; si el script no corre, el CSS la retira solo.
 */
export function SplashScreen() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const logo = el.querySelectorAll("[data-splash-logo]");
    const tl = gsap
      .timeline({ onComplete: () => setDone(true) })
      .fromTo(logo, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, ease: "back.out(1.4)", stagger: 0.08 })
      .to({}, { duration: 0.8 })
      .to(logo, { y: -20, opacity: 0, duration: 0.45, ease: "power3.in" })
      .to(el, { yPercent: -100, duration: 0.7, ease: "power3.inOut" }, "-=0.1");
    return () => {
      tl.kill();
    };
  }, []);

  if (done) return null;

  return (
    <div ref={root} aria-hidden className="splash pointer-events-none fixed inset-0 z-[9999] flex items-center justify-center bg-ink">
      <div className="flex flex-col items-center gap-5">
        <div data-splash-logo className="flex items-center gap-3.5 opacity-0">
          <Image src="/brand/logo-mark.png" alt="" width={128} height={128} priority className="h-14 w-14" />
          <span className="text-[44px] font-semibold tracking-tight text-mist">Pacífico</span>
        </div>
        <div data-splash-logo className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/45 opacity-0">
          Software Consultancy
        </div>
      </div>
    </div>
  );
}
