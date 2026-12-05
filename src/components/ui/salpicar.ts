// Salpicadura de luz desde el contorno de un botón redondo (la misma del chat de xayac.com).

// Valores repartidos sin azar: el servidor y el navegador deben pintar lo mismo.
const entre = (i: number, semilla: number) => Math.abs(Math.sin((i + 1) * semilla) * 1000) % 1;
const GOTAS = Array.from({ length: 26 }, (_, i) => {
  const x = (i + 0.2 + entre(i, 12.9898) * 0.6) / 26; // posición a lo ancho, 0 a 1
  return {
    x,
    dx: (x - 0.5) * 70 + (entre(i, 78.233) - 0.5) * 30, // se abren desde el centro
    dy: 14 + entre(i, 39.346) * 46,
    lado: 2.5 + entre(i, 4.1414) * 2.5,
    ms: 520 + entre(i, 93.989) * 300,
  };
});

/** Salpicadura desde el contorno de un botón redondo, sin rellenarlo. Las piezas se crean al vuelo y se quitan solas. */
export function salpicarBoton(boton: HTMLElement, color: string) {
  const { left, top, width, height } = boton.getBoundingClientRect();
  const centro = document.createElement("div");
  centro.setAttribute("aria-hidden", "true");
  centro.style.cssText = `position:fixed;left:${left + width / 2}px;top:${top + height / 2}px;z-index:2147483647;pointer-events:none`;
  document.body.append(centro);

  function pieza(lado: number, estilo: string, cuadros: Keyframe[], opciones: KeyframeAnimationOptions) {
    const x = document.createElement("span");
    x.style.cssText = `position:absolute;left:${-lado / 2}px;top:${-lado / 2}px;width:${lado}px;height:${lado}px;border-radius:50%;opacity:0;${estilo}`;
    centro.append(x);
    return x.animate(cuadros, opciones).finished;
  }

  const piezas = [
    ...[1.7, 2.3].map((alcance, i) =>
      pieza(
        width,
        `box-sizing:border-box;border:${i ? 1 : 2}px solid ${color};box-shadow:0 0 ${i ? 6 : 10}px ${color}`,
        [{ opacity: 0.95, scale: "1" }, { opacity: 0, scale: String(alcance) }],
        { duration: 750, delay: i * 90, easing: "cubic-bezier(0.25, 0.6, 0.4, 1)" },
      ),
    ),
    ...GOTAS.map(({ lado, ms }, i) => {
      const angulo = ((i + entre(i, 27.17) * 0.6) / GOTAS.length) * Math.PI * 2;
      const lejos = width * 0.8 + entre(i, 61.7) * 48;
      const punto = (r: number, caida = 0) => `${Math.cos(angulo) * r}px ${Math.sin(angulo) * r + caida}px`;
      return pieza(
        lado + 1,
        `background:#c4b5fd;box-shadow:0 0 6px 1px ${color}`,
        [
          { opacity: 1, translate: punto(width * 0.5) },
          { opacity: 0.9, translate: punto(lejos * 0.85), offset: 0.5 },
          { opacity: 0, translate: punto(lejos, 12) },
        ],
        { duration: ms, easing: "ease-out" },
      );
    }),
  ];
  void Promise.allSettled(piezas).then(() => centro.remove());
  boton.animate(
    [{ scale: "1" }, { scale: "0.88", offset: 0.22 }, { scale: "1.08", offset: 0.55 }, { scale: "1" }],
    { duration: 520, easing: "ease-out" },
  );
}
