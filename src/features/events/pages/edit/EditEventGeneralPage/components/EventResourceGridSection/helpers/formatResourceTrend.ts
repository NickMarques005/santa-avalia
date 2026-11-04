import type { EventGeneralResourceStat } from "@/features/events/types/event.general.types";

/**
 * Texto da variação do card a partir do que o backend mede (criados nos últimos 30 dias):
 * "+14%" · "+5 novos" (sem base de comparação, nasceu tudo na janela) · "Sem alterações".
 * O prefixo "+" é o que o card usa pra pintar de verde e mostrar a seta.
 */
export function formatResourceTrend(stat: EventGeneralResourceStat): string {
  if (stat.added <= 0) return "Sem alterações";
  if (stat.changePct === null) {
    return `+${stat.added} ${stat.added === 1 ? "novo" : "novos"}`;
  }
  return `+${stat.changePct}%`;
}
