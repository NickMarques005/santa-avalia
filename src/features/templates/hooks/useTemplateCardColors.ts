
import { assignTemplateCardColors, TemplateCardColor } from "@/features/templates/constants/template-card.colors";
import { useMemo } from "react";

// Estabiliza a atribuição de cor por render (useMemo com dependência no
// tamanho da lista) — evita as cores "piscarem"/trocarem a cada
// re-render enquanto a lista de templates não mudar de tamanho.
export function useTemplateCardColors(count: number): TemplateCardColor[] {
  return useMemo(() => assignTemplateCardColors(count), [count]);
}