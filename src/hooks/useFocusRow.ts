"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { FocusEvent, KeyboardEvent, PointerEvent } from "react";

/**
 * Selección con foco en una fila de tarjetas.
 * - Escritorio (lg, con mouse): se activa la tarjeta bajo el cursor o la que tiene
 *   foco de teclado; las flechas izquierda/derecha mueven el foco entre tarjetas.
 * - Riel deslizable (celular y tablet): la activa es la que queda en el punto de
 *   lectura del riel. Ese punto va del centro de la primera tarjeta (al inicio) al
 *   centro de la última (al final), para que ninguna quede sin poder activarse.
 *
 * Devuelve la ref de la lista, el índice activo (o null), el modo y los handlers
 * para la lista (`ul`) y para cada elemento (`item(k)`).
 */

export type FocusMode = "grid" | "rail" | "off";

const GRID = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";
const RAIL = "(max-width: 1023.98px)";

export function useFocusRow<T extends HTMLElement = HTMLUListElement>(count: number) {
  const list = useRef<T>(null);
  const [mode, setMode] = useState<FocusMode>("off");
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const [centered, setCentered] = useState<number | null>(null);
  /** Qué movió la selección por última vez: gana la interacción más reciente */
  const [last, setLast] = useState<"hover" | "focus">("hover");

  useEffect(() => {
    const grid = window.matchMedia(GRID);
    const rail = window.matchMedia(RAIL);
    const update = () => {
      setMode(grid.matches ? "grid" : rail.matches ? "rail" : "off");
      setHovered(null);
    };
    update();
    grid.addEventListener("change", update);
    rail.addEventListener("change", update);
    return () => {
      grid.removeEventListener("change", update);
      rail.removeEventListener("change", update);
    };
  }, []);

  // Riel: la tarjeta más cercana al punto de lectura, medido en cada frame de scroll
  useEffect(() => {
    const el = list.current;
    if (!el || mode !== "rail") {
      setCentered(null);
      return;
    }
    let raf = 0;
    const measure = () => {
      raf = 0;
      // offsetLeft no cambia con los transform del efecto: no hay realimentación
      const centers = (Array.from(el.children) as HTMLElement[]).map((c) => c.offsetLeft + c.offsetWidth / 2);
      if (!centers.length) return;
      const max = el.scrollWidth - el.clientWidth;
      const p = max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0;
      const ref = centers[0] + p * (centers[centers.length - 1] - centers[0]);
      let best = 0;
      centers.forEach((c, k) => {
        if (Math.abs(c - ref) < Math.abs(centers[best] - ref)) best = k;
      });
      setCentered(best);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [mode, count]);

  const onKeyDown = useCallback((e: KeyboardEvent<T>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const all = Array.from(list.current?.querySelectorAll<HTMLAnchorElement>(":scope > li a[href]") ?? []);
    const at = all.indexOf(document.activeElement as HTMLAnchorElement);
    if (at < 0) return;
    const next = all[at + (e.key === "ArrowRight" ? 1 : -1)];
    if (!next) return;
    e.preventDefault();
    next.focus();
  }, []);

  const onPointerLeave = useCallback(() => setHovered(null), []);

  const onBlur = useCallback((e: FocusEvent<T>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(null);
  }, []);

  const item = (k: number) => ({
    onPointerEnter: (e: PointerEvent<HTMLElement>) => {
      if (mode !== "grid" || e.pointerType !== "mouse") return;
      setHovered(k);
      setLast("hover");
    },
    onFocus: (e: FocusEvent<HTMLElement>) => {
      const visible = e.target.matches(":focus-visible");
      setFocused(visible ? k : null);
      if (visible) setLast("focus");
    },
  });

  // Escritorio: la interacción más reciente (mouse o teclado). Riel: el foco de
  // teclado si lo hay; si no, la tarjeta en el punto de lectura.
  const active =
    mode === "grid"
      ? last === "focus"
        ? (focused ?? hovered)
        : (hovered ?? focused)
      : mode === "rail"
        ? (focused ?? centered)
        : focused;

  return { list, mode, active, handlers: { onKeyDown, onPointerLeave, onBlur }, item };
}
