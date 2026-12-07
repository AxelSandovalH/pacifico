"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import Lenis from "lenis";
import { SCROLL_EVENT } from "@/lib/scroll";

/**
 * La página se construye con el scroll: cada pieza avanza según cuánto has bajado,
 * se detiene si te detienes y se desarma si subes.
 * - titulares (h2.display): palabra por palabra
 * - .label: las letras se descifran hasta formar la palabra
 * - párrafos y h3: línea por línea desde una máscara
 * - [data-line]: la línea se dibuja de izquierda a derecha
 * - [data-fade]: el bloque sube y aparece; los hermanos van escalonados
 * - [data-stagger]: sus hijos suben uno tras otro
 * - fotos dentro de [data-fade]: se descubren de abajo hacia arriba
 * - enlaces y botones: aparecen al final
 * - [data-count]: el número cuenta con el scroll
 * - [data-zoom]: la tarjeta grande crece hasta su tamaño y su foto se asienta
 * - [data-hero-out]: el texto del hero se aleja al bajar
 * Lo que está dentro de [data-nobuild] o de .process-card tiene su propia animación.
 *
 * No depende de "reducir movimiento" del sistema: en muchas laptops con Windows
 * viene apagado por rendimiento y dejaba la página sin vida. Todo es suave,
 * sin parpadeos ni giros, y solo responde al scroll.
 */

/**
 * Tramo del scroll en que se construye una pieza: de que asoma hasta que su
 * borde de arriba sube a 78% de la pantalla. Así queda armada en cuanto entra,
 * y no hay que llevarla hasta media pantalla para verla completa.
 */
const range = (trigger: Element, shift = 0) => ({
  trigger,
  start: `top ${100 - shift}%`,
  end: `top ${78 - shift}%`,
  scrub: 0.4,
});

export function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin);

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Anclas internas con scroll suave
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!;
      const el = id === "#top" ? 0 : document.querySelector<HTMLElement>(id);
      if (el === null) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: id === "#top" ? 0 : -8 });
    };
    document.addEventListener("click", onClick);
    // Desplazamientos pedidos desde otros componentes (ver lib/scroll)
    const onScrollTo = (e: Event) => {
      const { el, offset, immediate } = (e as CustomEvent<{ el: HTMLElement | number; offset?: number; immediate?: boolean }>).detail;
      e.preventDefault();
      lenis.scrollTo(el, { offset: offset ?? 0, immediate });
    };
    window.addEventListener(SCROLL_EVENT, onScrollTo);

    const splits: SplitText[] = [];
    const scope = "main > section:not(:first-child)";
    const skip = (el: Element) => !!el.closest("[data-nobuild], .process-card");
    // Una tarjeta con fondo sólido se apaga a negro en vez de volverse transparente:
    // sobre el fondo negro se ve igual, y la mantarraya de atrás no se asoma por ella
    const opaqueBg = (el: Element) => {
      const m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
      return !!m && m.length >= 3 && (m.length < 4 || Number(m[3]) === 1);
    };
    // La tarjeta puede ser el propio bloque o su envoltura directa
    const solid = (el: Element) => opaqueBg(el) || (!!el.firstElementChild && opaqueBg(el.firstElementChild));
    const dim = (el: Element, v: number) => (solid(el) ? { filter: `brightness(${v})` } : { opacity: v });

    const ctx = gsap.context(() => {
      // Bloques; los hermanos (tarjetas en fila) van un poco escalonados
      gsap.utils.toArray<HTMLElement>("[data-fade]").forEach((el) => {
        const sibs = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.hasAttribute("data-fade")) : [];
        const idx = Math.max(0, sibs.indexOf(el));
        gsap.from(el, { y: 60, ...dim(el, 0), ease: "none", scrollTrigger: range(el, idx * 3) });
      });

      // Hijos que suben uno tras otro (las tarjetas de productos)
      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((list) => {
        Array.from(list.children).forEach((child, i) => {
          gsap.from(child, { y: 120, ...dim(child, 0), ease: "none", scrollTrigger: range(list, i * 3) });
        });
      });

      // Líneas divisorias
      gsap.utils.toArray<HTMLElement>("[data-line]").forEach((el) => {
        gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, ease: "none", transformOrigin: "left center", scrollTrigger: range(el) });
      });

      // Fotos dentro de tarjetas
      gsap.utils.toArray<HTMLElement>(`${scope} [data-fade] img`).forEach((img) => {
        if (img.closest("[data-zoom]") || skip(img)) return;
        const box = img.parentElement!;
        const tl = gsap.timeline({ scrollTrigger: range(box, -4) });
        tl.fromTo(box, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none" });
        tl.fromTo(img, { scale: 1.35 }, { scale: 1, ease: "none" }, 0);
      });

      // Enlaces y botones: al final del tramo
      gsap.utils.toArray<HTMLElement>(`${scope} a`).forEach((el) => {
        if (skip(el)) return;
        gsap.from(el, { opacity: 0, scale: 0.85, y: 16, ease: "none", scrollTrigger: range(el, 8) });
      });

      // Números que cuentan con el scroll
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const suffix = el.dataset.suffix || "";
        const state = { v: 0 };
        const fmt = (v: number) => Math.round(v).toLocaleString("en-US") + suffix;
        el.textContent = fmt(0);
        gsap.to(state, {
          v: end,
          ease: "power1.out",
          scrollTrigger: range(el, 4),
          onUpdate: () => {
            el.textContent = fmt(state.v);
          },
        });
      });

      // Tarjetas grandes: crecen hasta su lugar y la foto se asienta
      gsap.utils.toArray<HTMLElement>("[data-zoom]").forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 0.88, borderRadius: 48, ...dim(el, 0.4) },
          {
            scale: 1,
            borderRadius: 28,
            ...dim(el, 1),
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 100%", end: "top 70%", scrub: 0.4 },
          },
        );
        el.querySelectorAll("img").forEach((img) => {
          gsap.fromTo(
            img,
            { scale: 1.22, yPercent: -6 },
            { scale: 1.04, yPercent: 4, ease: "none", scrollTrigger: { trigger: el, start: "top 100%", end: "bottom 0%", scrub: true } },
          );
        });
      });

      // Hero: el texto se aleja y se desvanece al bajar
      gsap.utils.toArray<HTMLElement>("[data-hero-out]").forEach((el) => {
        gsap.to(el, {
          y: -70,
          opacity: 0.15,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 12%", end: "bottom -20%", scrub: true },
        });
      });
    });

    // El texto se parte cuando las fuentes ya cargaron, para que los cortes sean los
    // reales. autoSplit vuelve a partir (y a crear la animación) si cambia el ancho.
    let alive = true;
    const build = () => {
      if (!alive) return;
      ctx.add(() => {
        // Titulares: palabra por palabra
        gsap.utils.toArray<HTMLElement>("main h2.display").forEach((el) => {
          el.removeAttribute("data-fade");
          splits.push(
            SplitText.create(el, {
              type: "words",
              mask: "words",
              wordsClass: "pb-[0.08em]",
              autoSplit: true,
              onSplit: (self) => gsap.from(self.words, { yPercent: 115, stagger: 0.12, ease: "none", scrollTrigger: range(el) }),
            }),
          );
        });

        // Etiquetas: las letras se descifran
        gsap.utils.toArray<HTMLElement>(`${scope} .label`).forEach((el) => {
          if (skip(el)) return;
          const text = el.textContent || "";
          el.textContent = " ";
          gsap.to(el, {
            ease: "none",
            scrambleText: { text, chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789", speed: 0.6 },
            scrollTrigger: range(el, -2),
          });
        });

        // Párrafos y subtítulos: línea por línea
        gsap.utils.toArray<HTMLElement>(`${scope} p, ${scope} h3`).forEach((el) => {
          if (skip(el) || el.closest("[aria-hidden], [data-count]") || el.classList.contains("label") || !el.textContent?.trim()) return;
          splits.push(
            SplitText.create(el, {
              type: "lines",
              mask: "lines",
              autoSplit: true,
              onSplit: (self) => gsap.from(self.lines, { yPercent: 110, stagger: 0.15, ease: "none", scrollTrigger: range(el, 3) }),
            }),
          );
        });
      });
      ScrollTrigger.refresh();
    };
    if (document.fonts) document.fonts.ready.then(build);
    else build();

    // Los rieles horizontales fijan su altura después de montarse; si el alto de la
    // página cambia, hay que volver a medir dónde empieza cada animación.
    let last = document.body.scrollHeight;
    let timer = 0;
    const ro = new ResizeObserver(() => {
      const h = document.body.scrollHeight;
      if (Math.abs(h - last) < 2) return;
      last = h;
      clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    ro.observe(document.body);

    return () => {
      alive = false;
      ro.disconnect();
      clearTimeout(timer);
      ctx.revert();
      splits.forEach((s) => s.revert());
      document.removeEventListener("click", onClick);
      window.removeEventListener(SCROLL_EVENT, onScrollTo);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return null;
}
