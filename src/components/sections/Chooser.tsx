"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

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
  title: string;
  body: string;
  points: string[];
  cta: string;
  art: React.ReactNode;
};

/** Foto de la casa a buena calidad, llenando su caja */
function Photo({ src, sizes, position }: { src: string; sizes: string; position?: string }) {
  return (
    <Image src={src} alt="" fill priority quality={90} sizes={sizes} className="object-cover" style={position ? { objectPosition: position } : undefined} />
  );
}

const doors: Door[] = [
  {
    href: "/studio",
    name: "Pacífico Studio",
    title: "Software a la medida.",
    body: "Diseñamos y construimos el sistema que tu operación necesita, contigo, de principio a fin.",
    points: ["Diagnóstico", "Diseño", "Desarrollo", "Acompañamiento"],
    cta: "Entrar al Studio",
    art: <Photo src="/assets/p-studio.jpg" sizes="(min-width: 1024px) 70vw, 100vw" position="60% 50%" />,
  },
  {
    href: "/productos",
    name: "Pacífico Products",
    title: "Productos listos para usar.",
    body: "Software que ya opera flotas, transporte, reservas y nómina. Lo contratas y empiezas a usarlo.",
    points: ["FleetNautic", "Tractio", "QuickTurno", "Xayac"],
    cta: "Ver los productos",
    art: (
      <span className="grid h-full w-full grid-cols-2 grid-rows-2 gap-[2px] bg-black">
        <span className="relative overflow-hidden">
          <Photo src="/assets/nautica/yate-mar.jpg" sizes="(min-width: 1024px) 35vw, 50vw" position="45% 50%" />
        </span>
        <span className="relative overflow-hidden">
          <Photo src="/assets/tractio/patio-aereo.jpg" sizes="(min-width: 1024px) 35vw, 50vw" />
        </span>
        <span className="relative overflow-hidden">
          <Photo src="/assets/p-camion.jpg" sizes="(min-width: 1024px) 35vw, 50vw" />
        </span>
        <span className="relative overflow-hidden bg-[radial-gradient(60%_70%_at_50%_55%,rgba(225,29,46,0.4)_0%,#0a0405_65%,#000_100%)]">
          <Image src="/assets/xayac/checador-penumbra.webp" alt="" fill priority quality={90} sizes="(min-width: 1024px) 35vw, 50vw" className="object-contain py-6" />
        </span>
      </span>
    ),
  },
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
        <header className="hero-fade flex shrink-0 items-center justify-center gap-2.5" style={{ animationDelay: "0.05s" }}>
          <Image src="/brand/logo-mark.png" alt="" width={64} height={64} className="h-7 w-7" priority />
          <span className="text-[19px] font-semibold tracking-tight">Pacífico</span>
        </header>

        <div className="chooser-intro shrink-0 overflow-hidden text-center">
          <h1 className="hero-fade display mt-5 text-[clamp(1.9rem,3.4vw,3.25rem)] leading-[1.05] [text-wrap:balance]" style={{ animationDelay: "0.12s" }}>
            ¿Qué necesita tu negocio?
          </h1>
          <p className="hero-fade mx-auto mt-3 max-w-[34rem] text-[15px] text-haze sm:text-[17px]" style={{ animationDelay: "0.2s" }}>
            Construimos software a la medida y también tenemos productos listos. Elige por dónde empezar.
          </p>
        </div>

        <main className="chooser-doors group/doors flex min-h-0 flex-1 flex-col gap-3 lg:flex-row lg:gap-5">
          {doors.map((d, i) => (
            <Link
              key={d.href}
              href={d.href}
              className="door hero-fade group relative isolate flex min-h-0 basis-0 flex-col justify-end overflow-hidden rounded-[28px] bg-card p-6 ring-1 ring-white/[0.08] outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:p-10"
              style={{ animationDelay: `${0.28 + i * 0.12}s`, flexGrow: `calc(1 + var(--f${i}, 0) * 0.8)` }}
            >
              <span aria-hidden className="door-art absolute inset-[-6%] -z-20" style={{ "--self": `var(--f${i}, 0)` } as React.CSSProperties}>
                {d.art}
              </span>
              <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/55 to-black/5" />
              {/* La otra puerta se apaga mientras una está al frente o bajo el mouse */}
              <span
                aria-hidden
                className="door-dim pointer-events-none absolute inset-0 z-10 bg-black"
                style={{ "--other": `var(--f${1 - i}, 0)` } as React.CSSProperties}
              />
              {/* Avance de esta puerta en el recorrido */}
              <span aria-hidden className="absolute inset-x-6 top-6 z-20 h-px overflow-hidden bg-white/15 sm:inset-x-10 sm:top-8">
                <span className="block h-full origin-left bg-white/80" style={{ transform: `scaleX(var(--f${i}, 0))` }} />
              </span>

              <span className="label text-white/70">{d.name}</span>
              <span className="display mt-2 block text-[clamp(1.75rem,3.6vw,3.5rem)] leading-[1.02] text-white [text-wrap:balance] sm:mt-3">
                {d.title}
              </span>
              <span className="door-more block overflow-hidden" style={{ "--f": `var(--f${i}, 0)` } as React.CSSProperties}>
                <span className="mt-3 block max-w-[30rem] text-[15px] leading-snug text-white/75 sm:text-[17px]">{d.body}</span>
                <span className="mt-4 flex flex-wrap gap-2">
                  {d.points.map((p) => (
                    <span key={p} className="rounded-full bg-white/10 px-3 py-1 text-[12px] font-medium text-white/85 backdrop-blur">
                      {p}
                    </span>
                  ))}
                </span>
              </span>
              <span className="mt-5 inline-flex items-center gap-2 self-start rounded-full bg-white px-6 py-3 text-[15px] font-medium text-black sm:mt-7">
                {d.cta}
                <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </Link>
          ))}
        </main>

        <p aria-hidden className="chooser-hint pointer-events-none absolute bottom-[5.5rem] sm:bottom-16 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/55 px-4 py-2 text-[13px] text-mist/90 ring-1 ring-white/15 backdrop-blur">
          Desliza para conocer cada una ↓
        </p>

        <footer className="hero-fade relative mt-4 flex shrink-0 flex-col items-center justify-between gap-1 text-center text-[12px] text-haze sm:flex-row sm:text-left" style={{ animationDelay: "0.5s" }}>
          <p>Pacífico Studio y Pacífico Products son marcas de Pacífico Holdings.</p>
          <p>Hecho en Manzanillo, Colima, México.</p>
        </footer>
      </div>
    </div>
  );
}
