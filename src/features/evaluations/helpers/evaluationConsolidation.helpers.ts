import { ConsolidationMethod } from "@/features/evaluations/types/evaluation.consolidation.types";

// Só formatação/apresentação — o cálculo em si mora no service
// (evaluationConsolidation.service.ts) e, quando o backend existir, vira
// sempre leitura de GET .../consolidated (RDN-4 §4), nunca recalculado no
// frontend.
export function formatConsolidationMethodLabel(method: ConsolidationMethod): string {
  return method === "weightedMean" ? "Média ponderada" : "Média simples";
}

export function formatDeviationLabel(deviation: number): string {
  const sign = deviation > 0 ? "+" : "";
  return `${sign}${deviation.toFixed(1)} pts`;
}
