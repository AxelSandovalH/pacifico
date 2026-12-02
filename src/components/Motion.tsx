"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/**
 * Movimiento de toda la página:
 * - scroll suave con inercia (Lenis)
 * - [data-split]: las palabras suben desde abajo al entrar en pantalla
 * - [data-reveal]: la imagen se revela con una cortina
 * - [data-fade]: aparece con un leve desplazamiento
 * - [data-manifesto]: la sección se fija y sus palabras se encienden con el scroll
 * Con "reducir movimiento" activado no se anima nada.
 */
export function Motion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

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

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        gsap.from(el.querySelectorAll(".w-in"), {
          yPercent: 110,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.045,
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const img = el.querySelector("img");
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%" } });
        tl.fromTo(
          el,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut" },
        );
        if (img) tl.from(img, { scale: 1.25, duration: 1.6, ease: "expo.out" }, 0.15);
      });

      gsap.utils.toArray<HTMLElement>("[data-fade]").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = Number(el.dataset.parallax || 12);
        gsap.fromTo(
          el,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, scrub: true },
          },
        );
      });

      // Números que cuentan al entrar en pantalla
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const pad = Number(el.dataset.pad || 0);
        const state = { v: 0 };
        el.textContent = "0".padStart(pad, "0");
        gsap.to(state, {
          v: end,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
          onUpdate: () => {
            el.textContent = String(Math.round(state.v)).padStart(pad, "0");
          },
        });
      });

      // Líneas que se dibujan con el scroll
      gsap.utils.toArray<HTMLElement>("[data-draw]").forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            transformOrigin: "left center",
            scrollTrigger: { trigger: el.parentElement, start: "top 75%", end: "bottom 55%", scrub: true },
          },
        );
      });

      // El hero se hunde al empezar a bajar
      const hero = document.querySelector<HTMLElement>("[data-hero]");
      if (hero) {
        const st = { trigger: hero, start: "top top", end: "bottom top", scrub: true };
        const orb = hero.querySelector("[data-hero-orb]");
        const copy = hero.querySelector("[data-hero-copy]");
        if (orb) gsap.to(orb, { yPercent: 18, scale: 0.82, opacity: 0.35, ease: "none", scrollTrigger: st });
        if (copy) gsap.to(copy, { y: -80, opacity: 0, ease: "none", scrollTrigger: st });
      }

      const manifesto = document.querySelector<HTMLElement>("[data-manifesto]");
      if (manifesto) {
        const words = manifesto.querySelectorAll<HTMLElement>(".mf-word");
        gsap.to(words, {
          opacity: 1,
          stagger: 0.5,
          ease: "none",
          scrollTrigger: {
            trigger: manifesto,
            start: "top top",
            end: "+=170%",
            scrub: 0.6,
            pin: true,
          },
        });
      }
    });

    return () => {
      ctx.revert();
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return null;
}
