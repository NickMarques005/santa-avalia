export type TemplateCardColor = "red" | "green" | "blue" | "purple" | "orange";

export interface TemplateCardColorTheme {
  gradient: string;
  iconBg: string;
  badgeBg: string;
  badgeColor: string;
}

// Mesma receita visual do .coverFallback do EditProjectGridCard (dois
// radial-gradient + cor base), só variando a cor base — mantém a
// "família" visual consistente entre as 5 variantes.
export const TEMPLATE_CARD_COLOR_THEME: Record<
  TemplateCardColor,
  TemplateCardColorTheme
> = {
  red: {
    gradient:
      "radial-gradient(circle at bottom right, rgba(255, 184, 148, 0.65), rgba(255, 255, 255, 0) 55%), radial-gradient(circle at center, rgba(255, 255, 255, 0.05), rgba(0, 0, 0, 0.2)), #eb4d5a",
    iconBg: "rgba(255, 255, 255, 0.18)",
    badgeBg: "#fff0f2",
    badgeColor: "#9f1239",
  },
  green: {
    gradient:
      "radial-gradient(circle at bottom right, rgba(190, 242, 200, 0.6), rgba(255, 255, 255, 0) 55%), radial-gradient(circle at center, rgba(255, 255, 255, 0.05), rgba(0, 0, 0, 0.2)), #16a34a",
    iconBg: "rgba(255, 255, 255, 0.18)",
    badgeBg: "#ecfdf3",
    badgeColor: "#15803d",
  },
  blue: {
    gradient:
      "radial-gradient(circle at bottom right, rgba(191, 219, 254, 0.65), rgba(255, 255, 255, 0) 55%), radial-gradient(circle at center, rgba(255, 255, 255, 0.05), rgba(0, 0, 0, 0.2)), #2563eb",
    iconBg: "rgba(255, 255, 255, 0.18)",
    badgeBg: "#eff6ff",
    badgeColor: "#1d4ed8",
  },
  purple: {
    gradient:
      "radial-gradient(circle at bottom right, rgba(221, 214, 254, 0.65), rgba(255, 255, 255, 0) 55%), radial-gradient(circle at center, rgba(255, 255, 255, 0.05), rgba(0, 0, 0, 0.2)), #7c3aed",
    iconBg: "rgba(255, 255, 255, 0.18)",
    badgeBg: "#f5f3ff",
    badgeColor: "#6d28d9",
  },
  orange: {
    gradient:
      "radial-gradient(circle at bottom right, rgba(254, 215, 170, 0.65), rgba(255, 255, 255, 0) 55%), radial-gradient(circle at center, rgba(255, 255, 255, 0.05), rgba(0, 0, 0, 0.2)), #ea580c",
    iconBg: "rgba(255, 255, 255, 0.18)",
    badgeBg: "#fff7ed",
    badgeColor: "#c2410c",
  },
};

export const TEMPLATE_CARD_COLOR_ORDER: TemplateCardColor[] = [
  "red",
  "green",
  "blue",
  "purple",
  "orange",
];

// Fisher-Yates simples — usado para embaralhar a ordem de atribuição sem
// repetir cor enquanto houver opções disponíveis no palette.
function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Atribui uma cor a cada item por índice, embaralhada e sem repetir
// enquanto count <= paleta.length. Se houver mais itens que cores, recicla
// (module) — aceitável, pois nesse ponto a variedade visual já foi dada
// pelos primeiros N cards.
export function assignTemplateCardColors(count: number): TemplateCardColor[] {
  const shuffled = shuffle(TEMPLATE_CARD_COLOR_ORDER);
  return Array.from({ length: count }, (_, i) => shuffled[i % shuffled.length]);
}
