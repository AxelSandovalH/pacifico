import { capabilities, productInfo, type Capability, type ProductId } from "@/content/solutions";

/**
 * Motor de "Tu caso": lee cómo describe un prospecto su operación y arma un
 * ejemplo de solución con las piezas del catálogo que coinciden. Corre en el
 * navegador, sin servidor: es inmediato y no inventa nada fuera del catálogo.
 */

export type Solution = {
  /** Productos que lo resuelven, del más al menos relacionado */
  products: { id: ProductId; name: string; color: string; line: string; href: string }[];
  /** Cada problema detectado con la pieza que lo resuelve */
  fixes: { pain: string; module: string; color: string }[];
  flow: string[];
  integrations: string[];
};

const MAX_FLOW = 6;

/** Minúsculas y sin acentos, para comparar como escribe la gente */
export function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** La palabra cuenta si empieza ahí: "reserva" encuentra "reservas" pero no "preservar" */
function mentions(text: string, keyword: string) {
  return new RegExp(`(^|[^a-z0-9])${escape(keyword)}`).test(text);
}

export function matchCapabilities(text: string): Capability[] {
  const t = normalize(text);
  return capabilities.filter((c) => c.keywords.some((k) => mentions(t, k)));
}

export function buildSolution(text: string): Solution | null {
  const matched = matchCapabilities(text);
  if (matched.length === 0) return null;

  // Cada coincidencia suma un punto a su producto; "a la medida" va al final
  const score = new Map<ProductId, number>();
  const specific = matched.filter((c) => !c.shared);
  for (const c of specific.length ? specific : matched) score.set(c.product, (score.get(c.product) ?? 0) + 1);
  const ranked = [...score.entries()]
    .sort(([a, sa], [b, sb]) => (a === "medida" ? 1 : b === "medida" ? -1 : sb - sa))
    .slice(0, 3)
    .map(([id]) => ({ id, ...productInfo[id] }));

  const ordered = [...matched].sort((a, b) => a.stage - b.stage);
  const colorOf = (c: Capability) => (c.shared ? "#5b93ff" : productInfo[c.product].color);
  const flow = ordered.map((c) => c.step).slice(0, MAX_FLOW);
  // Todo termina en ver los números; si no lo pidió, se agrega como cierre
  if (!ordered.some((c) => c.stage === 4) && flow.length < MAX_FLOW) {
    flow.push("Ves tu operación completa en un panel, al día");
  }

  const integrations = [...new Set(matched.flatMap((c) => c.integrations ?? []))];

  return {
    products: ranked,
    fixes: ordered.map((c) => ({ pain: c.pain, module: c.module, color: colorOf(c) })),
    flow,
    integrations,
  };
}

/** Resumen en texto para el correo de contacto */
export function solutionSummary(text: string, s: Solution) {
  return [
    "Hola, armé un ejemplo en su página y me interesa platicarlo.",
    "",
    "Mi operación:",
    text.trim(),
    "",
    `Productos sugeridos: ${s.products.map((p) => p.name).join(", ")}`,
    "Módulos:",
    ...s.fixes.map((f) => `- ${f.module}`),
  ].join("\n");
}
