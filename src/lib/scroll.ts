/**
 * Pide un desplazamiento suave hasta un elemento. Lo atiende Motion con Lenis,
 * que controla el scroll de la página; sin Lenis, usa el del navegador.
 */
export const SCROLL_EVENT = "pacifico:scroll-to";

export function scrollToElement(el: HTMLElement, offset = -72) {
  const handled = !window.dispatchEvent(new CustomEvent(SCROLL_EVENT, { detail: { el, offset }, cancelable: true }));
  if (!handled) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Lleva la página a una altura exacta, sin animación (al arrastrar la barra de profundidad) */
export function scrollToY(y: number) {
  const handled = !window.dispatchEvent(new CustomEvent(SCROLL_EVENT, { detail: { el: y, immediate: true }, cancelable: true }));
  if (!handled) window.scrollTo(0, y);
}
