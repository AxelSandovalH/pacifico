# Guía de diseño Pacífico (basada en Apple y software empresarial)

> Actualización 2026-12-02: se abandonó el concepto marino. El sitio es una
> empresa de software: fondo negro, superficies grafito (`card` #101114), azul
> `#3d8bff` solo para acciones, hero centrado con una ventana de producto que se
> endereza al hacer scroll, tiles de producto al estilo apple.com con una
> ilustración de su interfaz, franja de integraciones, cuadrícula de soluciones
> con íconos de línea y un CTA final en tarjeta. Las secciones 5 y 7 de abajo
> que hablan de navy, fotos de mar u orbe ya no aplican.

Resumen en nuestras palabras de las Human Interface Guidelines de Apple
(Typography, Layout, Motion, Color, Writing, Accessibility) y de cómo Apple
construye sus páginas empresariales (apple.com/mx/business). Es la regla para
cualquier cambio en el sitio.

Fuentes: developer.apple.com/design/human-interface-guidelines ·
apple.com/mx/business

---

## 1. Principios

1. **Claridad antes que efecto.** Cada sección dice una sola cosa. Si un
   efecto no ayuda a entender, se quita.
2. **Jerarquía por peso, tamaño y color.** Una familia tipográfica
   (Inter Tight). Nada de mezclar serif, mono y sans en el mismo bloque.
3. **El contenido manda.** Fotos grandes, a color, en tarjetas redondeadas.
   La interfaz se aparta.
4. **Movimiento con propósito.** Breve, suave, opcional. Nunca es el único
   medio para transmitir información y siempre respeta "reducir movimiento".
5. **Confianza.** Datos concretos, nombres reales, un solo llamado a la acción
   claro por sección.

## 2. Tipografía

| Rol | Tamaño | Peso | Notas |
| --- | --- | --- | --- |
| Hero | clamp(3rem, 7vw, 6rem) | 600 | interlineado 1.03, tracking -0.03em |
| Titular de sección | clamp(2.25rem, 4.6vw, 4rem) | 600 | alineado a la izquierda |
| Titular de tarjeta | 1.75–2rem | 600 | máximo 3 líneas |
| Subtítulo | 1.25–1.5rem | 500 | color gris (`haze`), máximo ~40 caracteres por línea |
| Texto | 1.0625rem (17 px) | 400 | interlineado 1.5 |
| Etiqueta | 0.875rem | 600 | sentence case, sin mayúsculas forzadas |

- Nunca pesos ligeros (100–300) en texto pequeño.
- Énfasis: una frase en color `mist` dentro de un párrafo gris ("Lo importante
  primero" en blanco, el resto en gris). No cursivas decorativas.
- Contraste mínimo 4.5:1 en texto normal, 3:1 en texto grande.

## 3. Layout

- Contenedor de 1200 px con márgenes de 20 px (móvil) a 48 px.
- Ritmo vertical generoso: 120–160 px entre secciones en escritorio.
- Titular arriba a la izquierda, contenido abajo. El ojo lee en Z.
- Agrupar con espacio, no con líneas. Pocos bordes.
- Tarjetas: radio 28 px, fondo navy sólido (`#0b1630`) o foto a sangre.
- Carruseles horizontales para colecciones (productos, casos): tarjetas
  de ancho fijo, scroll con snap y botones ‹ › abajo a la derecha.
- Revelado progresivo: la tarjeta resume, el enlace "Más información ›"
  lleva al detalle.

## 4. Patrones de página empresarial (apple.com/business)

1. **Sub-navegación fija**: barra delgada a todo lo ancho, nombre a la
   izquierda, 3–4 enlaces pequeños y un botón azul en píldora a la derecha.
2. **Hero**: titular grande, subtítulo gris corto, dos acciones (botón
   primario + enlace "›").
3. **Carrusel "Conoce…"**: tarjetas altas con etiqueta, titular corto en negrita
   y botón "+".
4. **Datos duros**: tarjetas con una cifra grande, una frase y la fuente en
   letra pequeña.
5. **Casos reales**: "Empresas reales. Resultados reales." con foto del
   cliente.
6. **Filas de producto**: frase en negrita como entrada + explicación en gris +
   "Más información ›".
7. **Cierre**: un llamado claro ("Contáctanos") sobre fondo limpio.

## 5. Color

- Fondo `#04060b` (negro) y navy (`#0a1a3d`, `#12285a`) para tarjetas y
  degradados. Nunca crema, nunca escala de grises en fotos.
- Azul claro `#5b8cff` solo para acciones (botones, enlaces) y un acento por
  sección. El color nunca es el único portador de significado.
- Texto: `mist` (#eef2f8) principal, `haze` (#8e9cba) secundario.

## 6. Escritura

- Lo más importante primero. Frases cortas.
- Botones con verbo: "Hablemos", "Ver productos", "Escríbenos".
- Enlaces descriptivos con "›": "Conoce FleetNautic ›". Nunca "haz clic aquí".
- Español de México, tuteo, sin tecnicismos innecesarios.

## 7. Movimiento

- Aparición: opacidad 0→1 y 24 px hacia arriba, 0.8 s, `cubic-bezier(.16,1,.3,1)`.
- Un solo momento cinematográfico por página (La inmersión). El resto, quieto.
- Sin rastros de cursor, sin botones magnéticos, sin inclinación 3D en
  tarjetas: distraen y restan seriedad.
- WebGL (orbe, agua) como fondo atmosférico, lento, sin competir con el texto.

## 8. Accesibilidad

- Enlace "Saltar al contenido", foco visible, áreas táctiles de 44 px.
- `alt` en imágenes con contenido; vacío en las decorativas.
- Todo lo animado tiene versión estática con `prefers-reduced-motion`.
