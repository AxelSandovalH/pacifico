"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { bookingUrl } from "@/content/site";
import { sides } from "@/content/sides";
import { OceanVideo } from "@/components/visuals/OceanVideo";

/**
 * Pantalla de entrada: dos puertas, Studio y Products, contadas con el scroll.
 * Cada puerta es el hero de su lado: su video, su titular y sus botones.
 * La escena se queda fija mientras bajas:
 * 1. la pregunta se retira y las dos puertas llenan la pantalla;
 * 2. Studio pasa al frente (se ensancha y muestra lo que incluye);
 * 3. luego Products;
 * 4. al final quedan las dos a la par para elegir.
 * Las fotos se desplazan un poco con el scroll. En escritorio la puerta bajo el
 * mouse también se ensancha. Se puede entrar a cualquiera en cualquier momento.
 */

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
          {sides.map((d, i) => (
            <div
              key={d.href}
              className="door hero-fade group relative isolate flex min-h-0 basis-0 flex-col justify-end overflow-hidden rounded-[24px] bg-black p-6 ring-1 ring-white/10 focus-within:ring-2 focus-within:ring-white/70 sm:p-10"
              style={{ animationDelay: `${0.2 + i * 0.1}s`, flexGrow: `calc(1 + var(--f${i}, 0) * 0.8)` }}
            >
              <span aria-hidden className="door-art absolute inset-[-6%] -z-20 bg-black" style={{ "--self": `var(--f${i}, 0)` } as React.CSSProperties}>
                {d.videos.map((v, k) => (
                  <OceanVideo
                    key={v}
                    name={v}
                    className={`absolute inset-0 h-full w-full object-cover lg:translate-x-[14%] ${d.videos.length > 1 ? `jelly-turn ${k ? "jelly-b" : ""}` : ""}`}
                  />
                ))}
              </span>
              {/* Sombra abajo y a la izquierda: ahí va el texto */}
              <span
                aria-hidden
                className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(0,0,0,0.9)_0%,rgba(0,0,0,0.35)_55%,rgba(0,0,0,0.1)_100%)] lg:bg-[linear-gradient(to_right,rgba(0,0,0,0.9)_0%,rgba(0,0,0,0.6)_45%,transparent_80%)]"
              />
              {/* Toda la puerta lleva a su página; los botones quedan encima */}
              <Link href={d.href} aria-label={`Entrar a Pacífico ${d.name}`} className="absolute inset-0 z-[5] outline-none" />
              {/* La otra puerta se apaga mientras una está al frente o bajo el mouse */}
              <span
                aria-hidden
                className="door-dim pointer-events-none absolute inset-0 z-10 bg-black"
                style={{ "--other": `var(--f${1 - i}, 0)` } as React.CSSProperties}
              />
              <div className="pointer-events-none relative z-20 max-w-[34rem] text-white">
                <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-white/60 sm:text-[13px]">
                  Pacífico {d.name}
                </p>
                <h2 className="display mt-3 text-[clamp(1.75rem,3.6vw,3.5rem)] leading-[1.02]">{d.title.join(" ")}</h2>
                <p className="mt-4 hidden max-w-[30rem] text-[16px] leading-relaxed text-white/75 sm:block">{d.sub}</p>
                <div className="pointer-events-auto mt-5 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-3">
                  <Link
                    href={d.href}
                    className="rounded-full bg-white px-5 py-2.5 text-[14px] font-medium text-black transition hover:bg-white/85 sm:text-[15px]"
                  >
                    Entrar a {d.name} →
                  </Link>
                  <a
                    href={d.primary.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="rounded-full px-5 py-2.5 text-[14px] font-medium text-white ring-1 ring-white/40 transition hover:bg-white/10 sm:text-[15px]"
                  >
                    {d.primary.label}
                  </a>
                </div>
              </div>
            </div>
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
