"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Scroll horizontal fijo: en pantallas anchas la sección se queda pegada arriba
 * y el scroll vertical mueve el riel (`track`) de lado. En celular el riel es un
 * carrusel normal que se desliza con el dedo; aquí solo se lee su avance.
 *
 * Devuelve las refs del contenedor (`outer`, que debe medir `calc(100svh + runway)`
 * cuando `pinned` es true) y del riel (`track`).
 */

/** Píxeles de scroll vertical por cada píxel que avanza el riel: más alto = más lento */
const SLOW = 2.2;

export function useHScroll<O extends HTMLElement = HTMLDivElement, T extends HTMLElement = HTMLUListElement>() {
  const outer = useRef<O>(null);
  const track = useRef<T>(null);
  const [pinned, setPinned] = useState(false);
  const [dist, setDist] = useState(0);
  const [progress, setProgress] = useState(0);

  // No depende de "reducir movimiento": el riel solo se mueve cuando la persona hace scroll
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px)");
    const update = () => setPinned(wide.matches);
    update();
    wide.addEventListener("change", update);
    return () => wide.removeEventListener("change", update);
  }, []);

  // Distancia que tiene que recorrer el riel para mostrar su último elemento
  useEffect(() => {
    const t = track.current;
    if (!t || !pinned) return;
    const measure = () => {
      const pad = parseFloat(getComputedStyle(t).paddingLeft) || 0;
      setDist(Math.max(0, t.scrollWidth - window.innerWidth + pad));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pinned]);

  // Escritorio: el scroll vertical mueve el riel
  useEffect(() => {
    const o = outer.current;
    const t = track.current;
    if (!o || !t || !pinned) {
      if (t) t.style.transform = "";
      return;
    }
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = o.getBoundingClientRect();
        const total = r.height - window.innerHeight;
        const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
        t.style.transform = `translate3d(${-p * dist}px,0,0)`;
        setProgress(p);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pinned, dist]);

  // Celular: avance del carrusel nativo
  useEffect(() => {
    const t = track.current;
    if (!t || pinned) return;
    const onScroll = () => {
      const max = t.scrollWidth - t.clientWidth;
      setProgress(max > 0 ? t.scrollLeft / max : 0);
    };
    onScroll();
    t.addEventListener("scroll", onScroll, { passive: true });
    return () => t.removeEventListener("scroll", onScroll);
  }, [pinned]);

  return { outer, track, pinned, runway: dist * SLOW, progress };
}
