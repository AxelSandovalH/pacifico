"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { BotonAgenda } from "@/components/ui/Agenda";

/**
 * Pantalla de entrada: dos puertas, Studio y Products, en una sola vista fija
 * (sin scroll). Al fondo, destellos lejanos azul, morado y naranja que se
 * mueven despacio. En escritorio la puerta bajo el mouse se ensancha.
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

/** Destellos lejanos: posición (%), tamaño (px), color, duración y retraso (s) */
const sparks = [
  { x: 8, y: 14, s: 3, c: "#5b93ff", d: 5.5, t: 0 },
  { x: 22, y: 34, s: 2, c: "#a78bfa", d: 7, t: 1.2 },
  { x: 36, y: 9, s: 2, c: "#fb923c", d: 6.2, t: 2.6 },
  { x: 47, y: 27, s: 3, c: "#5b93ff", d: 8, t: 0.8 },
  { x: 61, y: 12, s: 2, c: "#a78bfa", d: 5.8, t: 3.1 },
  { x: 73, y: 31, s: 3, c: "#fb923c", d: 7.4, t: 1.9 },
  { x: 86, y: 18, s: 2, c: "#5b93ff", d: 6.6, t: 4 },
  { x: 93, y: 6, s: 3, c: "#a78bfa", d: 8.4, t: 2.2 },
  { x: 14, y: 52, s: 2, c: "#fb923c", d: 6.8, t: 3.6 },
  { x: 52, y: 4, s: 2, c: "#a78bfa", d: 7.8, t: 0.4 },
  { x: 80, y: 44, s: 2, c: "#5b93ff", d: 6, t: 2.9 },
  { x: 30, y: 20, s: 2, c: "#5b93ff", d: 9, t: 4.6 },
];

export function Chooser() {
  // Esta vista no tiene scroll: todo cabe en una pantalla
  useEffect(() => {
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = prev;
    };
  }, []);

  return (
    <div className="chooser relative isolate h-[100svh] overflow-hidden bg-ink text-mist">
      <div aria-hidden className="chooser-sky pointer-events-none absolute inset-0 -z-10">
        <span className="sky-glow sky-glow-blue" />
        <span className="sky-glow sky-glow-violet" />
        <span className="sky-glow sky-glow-orange" />
        {sparks.map((p, i) => (
          <span
            key={i}
            className="sky-spark"
            style={
              {
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: p.s,
                height: p.s,
                "--c": p.c,
                animationDuration: `${p.d * 0.75}s`,
                animationDelay: `${p.t}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
      <div className="flex h-full flex-col px-[var(--gutter)] pb-5">
        <header className="chooser-header hero-fade relative flex shrink-0 items-center justify-center" style={{ animationDelay: "0.05s" }}>
          <span className="flex flex-col items-center gap-2 sm:gap-3">
            <Image src="/brand/logo-mark.png" alt="" width={128} height={128} className="h-12 w-12 sm:h-16 sm:w-16" priority />
            <span className="text-[17px] font-semibold tracking-tight sm:text-[clamp(1.15rem,1.8vw,1.6rem)]">
              Pacífico <span className="font-medium text-mist/75">Software Consultancy</span>
            </span>
          </span>
          <BotonAgenda
            className="absolute right-0 top-4 rounded-full bg-white/10 px-4 py-1.5 text-[13px] font-medium text-mist ring-1 ring-white/15 backdrop-blur transition hover:bg-white hover:text-black sm:top-6"
          >
            <span className="sm:hidden">Demo</span>
            <span className="hidden sm:inline">Agenda tu demo</span>
          </BotonAgenda>
        </header>

        <div className="chooser-intro flex shrink-0 items-center justify-center overflow-hidden text-center">
          <h1
            className="hero-fade display text-balance text-[clamp(2.25rem,6vw,5.5rem)] font-semibold leading-[1.05] text-white"
            style={{ animationDelay: "0.12s" }}
          >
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

        <footer className="hero-fade mt-4 shrink-0 text-center text-[12px] text-haze" style={{ animationDelay: "0.4s" }}>
          Una empresa de Pacífico Holdings
        </footer>
      </div>
    </div>
  );
}
