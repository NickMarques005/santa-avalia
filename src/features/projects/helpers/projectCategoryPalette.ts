export interface CategoryGradient {
  light: [string, string];
  iconHue: number;
}

export const CATEGORY_GRADIENTS: Record<string, CategoryGradient> = {
  ia: { light: ["#c62839", "#7a1220"], iconHue: 320 },
  app: { light: ["#d7ddf7", "#b7c1ee"], iconHue: 245 },
  web: { light: ["#f4a6b4", "#e8798d"], iconHue: 330 },
  saude: { light: ["#dce3ec", "#c3ccda"], iconHue: 300 },
  energia: { light: ["#f5b98a", "#ec9a5c"], iconHue: 20 },
  jogo: { light: ["#c9a8ef", "#b485e6"], iconHue: 260 },
  seguranca: { light: ["#a8c4ef", "#87abe3"], iconHue: 220 },
  eco: { light: ["#a8d9b3", "#84c794"], iconHue: 130 },
  educacao: { light: ["#f0d18a", "#e6bb5c"], iconHue: 45 },
  dados: { light: ["#b3c5ef", "#93aae3"], iconHue: 230 },
  hardware: { light: ["#c3cad6", "#a9b2c2"], iconHue: 250 },
  default: { light: ["#dde2e9", "#c7cedb"], iconHue: 250 },
};

export const CATEGORY_LABELS: Record<string, string> = {
  ia: "IA",
  app: "App",
  web: "Web",
  saude: "Saúde",
  energia: "Energia",
  jogo: "Jogo",
  seguranca: "Segurança",
  eco: "Eco",
  educacao: "Educação",
  dados: "Dados",
  hardware: "Hardware",
};

export function getCardGradient(
  category: string | null | undefined,
  isLead: boolean,
): CategoryGradient {
  if (isLead) return CATEGORY_GRADIENTS.ia;
  if (!category) return CATEGORY_GRADIENTS.default;
  return CATEGORY_GRADIENTS[category] ?? CATEGORY_GRADIENTS.default;
}
