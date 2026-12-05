# Guía de ingeniería: librerías, arquitectura y hábitos

Referencia para trabajar en este repo (Next.js 16, React 19, Tailwind 4, GSAP, Lenis, Three).
Complementa a `docs/design/apple-design-guide.md`, que define el *look*; esta guía define *con qué* y *cómo* se construye.

---

## 1. Librerías: qué usar para cada cosa

Regla general: **una librería por trabajo**. No mezclar dos que hagan lo mismo.

| Trabajo | Usamos | Alternativa válida | Cuándo NO |
|---|---|---|---|
| Estilos | **Tailwind 4** (tokens en `globals.css` con `@theme`) | — | No agregar CSS-in-JS ni otra librería de estilos. |
| Animación con timeline / scroll | **GSAP + ScrollTrigger** (gratis y MIT, incluidos todos los plugins) | — | Para un fade simple basta CSS. |
| Smooth scroll | **Lenis**, sincronizado con ScrollTrigger | — | Respetar `prefers-reduced-motion`: sin Lenis ni animaciones largas. |
| Transiciones de componente (entrar/salir, layout) | CSS o GSAP | **Motion** (antes Framer Motion) si hace falta `AnimatePresence` o layout animations | No tener GSAP y Motion haciendo lo mismo en la misma sección. |
| 3D / WebGL | **Three.js** directo | **React Three Fiber + drei** si la escena crece (varios objetos, interacción, estado) | Un shader de fondo no justifica R3F. |
| Componentes accesibles (menús, diálogos, tabs, tooltips) | — (aún no hace falta) | **Base UI** (equipo de Radix + MUI + Floating UI) o **Radix**; vía **shadcn/ui** si queremos el código copiado al repo | No escribir a mano un modal o dropdown: el foco, el teclado y ARIA salen mal. |
| Íconos | SVG propios (`your-case/icons.tsx`) | **Lucide** si se necesitan muchos | Nunca mezclar dos sets de íconos. |
| Formularios (si llegan) | — | **React Hook Form + Zod** | — |
| Inspiración de componentes animados | — | Aceternity UI, Magic UI, Motion Primitives | Solo como referencia: el sitio debe verse propio, no de plantilla. |

Para apps internas o productos tipo ERP (FleetNautic, etc.), el consenso de 2026 es **shadcn/ui sobre Base UI o Radix** para un sistema de diseño propio, y **MUI** si se quiere un catálogo enorme ya resuelto.

---

## 2. Arquitectura del repo

Next.js no impone estructura; esta es la nuestra y hay que mantenerla:

```
src/
  app/            rutas, layout, metadata (OG, icon). Sin lógica de negocio.
  content/        TODO el texto y los datos (site.ts, solutions.ts, process.tsx).
  components/
    layout/       Header, Footer, Motion, ScrollRail: lo que envuelve la página.
    sections/     Una sección = un archivo. Solo acomoda contenido de content/.
    ui/           Piezas reutilizables sin contenido propio (Section, cards, links).
    visuals/      Ilustraciones, demos, 3D. Pesados: cargarlos tarde si se puede.
  hooks/          Hooks de cliente reutilizables.
  lib/            Funciones puras (sin React) y utilidades de scroll/animación.
```

Reglas:

1. **Contenido separado de presentación.** Un texto se cambia en `content/`, nunca dentro de un componente. Nada de cifras ni testimonios inventados.
2. **Server Component por defecto.** `"use client"` solo donde hay estado, eventos, efectos o APIs del navegador, y lo más abajo posible en el árbol (la hoja interactiva, no la sección entera).
3. **Una dirección de dependencias:** `app → sections → ui/visuals → lib`. `ui/` nunca importa de `sections/`; `lib/` nunca importa React.
4. **Si algo crece, se vuelve carpeta** (como `sections/your-case/`): componente principal + piezas + íconos juntos.
5. **Lógica compartida en `lib/`, no en route handlers.** Un Server Component llama la función directo; no se hace fetch a nuestra propia API.
6. **Pesados al final.** Three, demos y videos con `next/dynamic` o montados al entrar en viewport. Imágenes siempre con `next/image` y tamaños correctos.
7. **Antes de usar una API de Next, leer `node_modules/next/dist/docs/`** (esta versión cambia cosas respecto a lo conocido; p. ej. `params`, `cookies()` y `headers()` son async).

---

## 3. Buenos hábitos

**Código**
- TypeScript estricto; tipos de datos en `content/` (como `ProductCardData`). Nada de `any`.
- Componentes chicos con un solo trabajo. Si un archivo pasa de ~200 líneas, partirlo.
- Nombres que digan qué es (`ProductCard`, no `Card2`). Comentarios que expliquen el *por qué*.
- Sin código muerto ni comentado: para eso está git.
- Cada animación GSAP dentro de `gsap.context()` / `useGSAP` y con limpieza al desmontar.

**Diseño en código**
- Colores, radios y espacios como tokens en `globals.css`, nunca hex sueltos.
- Una familia tipográfica, una escala de tamaños, un ritmo de secciones (`Section`).
- Accesibilidad mínima: HTML semántico, `alt` real, foco visible, contraste AA, `aria-labelledby` en secciones, todo usable con teclado.
- `prefers-reduced-motion` respetado en cada animación.

**Rendimiento**
- Meta: Lighthouse ≥ 90 en móvil; LCP < 2.5 s; sin saltos de layout (CLS ≈ 0).
- Revisar cada librería nueva con su peso antes de instalarla.

**Flujo**
- Commits pequeños con mensaje en imperativo que diga qué cambió y para qué.
- `npm run lint` y `npm run build` limpios antes de commitear.
- Probar en móvil (375 px) y escritorio en cada cambio visual.
- Rama aparte para cambios grandes; `main` siempre desplegable.

---

## Fuentes

- Next.js, docs locales: `node_modules/next/dist/docs/01-app/01-getting-started/02-project-structure.md` y `05-server-and-client-components.md`
- [Builder.io: React component libraries 2026](https://www.builder.io/blog/react-component-libraries-2026)
- [Telerik: Top React UI libraries 2026](https://www.telerik.com/blogs/top-10-best-react-ui-libraries-2026-ai-dx-edition)
- [Untitled UI: shadcn alternatives](https://www.untitledui.com/blog/shadcn-alternatives)
- [Syncfusion: Motion vs GSAP en React](https://www.syncfusion.com/blogs/post/motion-vs-gsap-react.md)
- [LogRocket: React animation libraries](https://blog.logrocket.com/the-top-5-react-animation-libraries-compared)
- [Next.js: Project structure](https://nextjs.org/docs/app/getting-started/project-structure)
