import type { EvaluatorProjectResult } from "@/features/evaluations/types/evaluation.consolidation.types";

export interface EvaluatorProjectResultCardProps {
  result: EvaluatorProjectResult;
  // Nota de corte (apresentação): true/false = passou/não passou; null/ausente = sem corte.
  passed?: boolean | null;
  // Texto do aviso de resultado parcial (padrão: evento).
  partialNote?: string;
}
