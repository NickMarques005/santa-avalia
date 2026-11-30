import { useMemo } from "react";
import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import { EVALUATION_STATS_CONFIG, EvaluationStatKey } from "../constants/evaluationStats.constants";

export interface EvaluationStatResult {
  key: EvaluationStatKey;
  icon: (typeof EVALUATION_STATS_CONFIG)[number]["icon"];
  label: string;
  value: number;
}

// Conta sobre a lista completa do evento (não sobre o recorte filtrado) — a barra descreve o evento, não a busca.
export const useEventEvaluationStats = (evaluations: BaseEvaluationItem[]): EvaluationStatResult[] =>
  useMemo(() => {
    const values: Record<EvaluationStatKey, number> = {
      total: evaluations.length,
      completed: 0,
      inProgress: 0,
      overdue: 0,
      discarded: 0,
    };
    evaluations.forEach((evaluation) => {
      if (evaluation.status === "completed") values.completed += 1;
      else if (evaluation.status === "in_progress") values.inProgress += 1;
      else if (evaluation.status === "overdue") values.overdue += 1;
      if (evaluation.discarded) values.discarded += 1;
    });
    return EVALUATION_STATS_CONFIG.map((config) => ({ ...config, value: values[config.key] }));
  }, [evaluations]);
