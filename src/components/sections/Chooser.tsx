"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { bookingUrl } from "@/content/site";

/**
 * Pantalla de entrada: dos puertas, Studio y Products, contadas con el scroll.
 * La escena se queda fija mientras bajas:
 * 1. la pregunta se retira y las dos puertas llenan la pantalla;
 * 2. Studio pasa al frente (se ensancha y muestra lo que incluye);
 * 3. luego Products;
 * 4. al final quedan las dos a la par para elegir.
 * Las fotos se desplazan un poco con el scroll. En escritorio la puerta bajo el
 * mouse también se ensancha. Se puede entrar a cualquiera en cualquier momento.
 */

type Door = {
  href: string;
  name: string;
  line: string;
  src: string;
  position?: string;
};

const doors: Door[] = [
  { href: "/studio", name: "Studio", line: "Software a la medida", src: "/assets/p-studio.jpg", position: "60% 50%" },
  { href: "/productos", name: "Products", line: "Productos listos para usar", src: "/assets/nautica/yate-mar.jpg", position: "45% 50%" },
];

/** 0 antes de `a`, 1 después de `b`, suave en medio */
const ease = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function Chooser() {
  const root = useRef<HTMLDivElement>(null);

  // El avance del scroll se vuelve variables CSS: sin volver a renderizar
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const total = el.offsetHeight - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total)) : 0;
      const intro = ease(0, 0.18, p);
      const studio = ease(0.18, 0.32, p) * (1 - ease(0.48, 0.6, p));
      const products = ease(0.48, 0.6, p) * (1 - ease(0.8, 0.92, p));
      const vars: Record<string, number> = {
        "--p": p,
        "--intro": intro,
        "--f0": studio,
        "--f1": products,
      };
      for (const k in vars) el.style.setProperty(k, vars[k].toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={root} className="chooser relative h-[300svh] bg-ink text-mist">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden px-[var(--gutter)] pb-5 pt-6">
        <header className="hero-fade relative flex shrink-0 items-center justify-center gap-2.5" style={{ animationDelay: "0.05s" }}>
          <Image src="/brand/logo-mark.png" alt="" width={64} height={64} className="h-7 w-7" priority />
          <span className="text-[19px] font-semibold tracking-tight">Pacífico</span>
          <a
            href={bookingUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="absolute right-0 rounded-full bg-white/10 px-4 py-1.5 text-[13px] font-medium text-mist ring-1 ring-white/15 transition hover:bg-white hover:text-black"
          >
            <span className="sm:hidden">Demo</span>
            <span className="hidden sm:inline">Agenda tu demo</span>
          </a>
        </header>

        <div className="chooser-intro shrink-0 overflow-hidden text-center">
          <h1 className="hero-fade mt-5 text-[15px] text-haze sm:text-[17px]" style={{ animationDelay: "0.12s" }}>
            ¿Qué necesita tu negocio?
          </h1>
        </div>

        <main className="chooser-doors group/doors flex min-h-0 flex-1 flex-col gap-3 lg:flex-row lg:gap-4">
          {doors.map((d, i) => (
            <Link
              key={d.href}
              href={d.href}
              aria-label={`Pacífico ${d.name}: ${d.line}`}
              className="door hero-fade group relative isolate flex min-h-0 basis-0 flex-col justify-end overflow-hidden rounded-[24px] bg-card p-7 outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:p-10"
              style={{ animationDelay: `${0.2 + i * 0.1}s`, flexGrow: `calc(1 + var(--f${i}, 0) * 0.8)` }}
            >
              <span aria-hidden className="door-art absolute inset-[-6%] -z-20" style={{ "--self": `var(--f${i}, 0)` } as React.CSSProperties}>
                <Image
                  src={d.src}
                  alt=""
                  fill
                  priority
                  quality={90}
                  sizes="(min-width: 1024px) 70vw, 100vw"
                  className="object-cover"
                  style={d.position ? { objectPosition: d.position } : undefined}
                />
              </span>
              <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />
              {/* La otra puerta se apaga mientras una está al frente o bajo el mouse */}
              <span
                aria-hidden
                className="door-dim pointer-events-none absolute inset-0 z-10 bg-black"
                style={{ "--other": `var(--f${1 - i}, 0)` } as React.CSSProperties}
              />
              <span className="flex items-end justify-between gap-6">
                <span>
                  <span className="display block text-[clamp(2.5rem,5vw,4.75rem)] leading-none text-white">{d.name}</span>
                  <span className="mt-3 block text-[15px] text-white/70 sm:text-[17px]">{d.line}</span>
                </span>
                <span
                  aria-hidden
                  className="mb-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[18px] text-white ring-1 ring-white/40 transition duration-500 group-hover:bg-white group-hover:text-black"
                >
                  →
                </span>
              </span>
            </Link>
          ))}
        </main>

        <footer className="hero-fade mt-4 grid shrink-0 text-center text-[12px] text-haze" style={{ animationDelay: "0.4s" }}>
          <span className="chooser-hint block">Desliza ↓</span>
          <span className="chooser-legal block">Una empresa de Pacífico Holdings</span>
        </footer>
      </div>
    </div>
  );
}
