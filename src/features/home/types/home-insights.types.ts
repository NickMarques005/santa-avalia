import type { EventStatus } from "@/features/events/types/event.structure.types";
import type { ActiveEvaluationItem, EvaluatorRankingItem } from "@/features/evaluations/types/evaluation.item.types";

// Espelha `domains/home/dtos/homeInsights.dto.ts` do back. Notas na escala 0–10.

export interface HomeInsightEvent {
  id: string;
  name: string;
  status: EventStatus;
  imageUrl: string | null;
}

export interface HomeInsightEventsResponse {
  events: HomeInsightEvent[];
}

export interface HomeScoreDistribution {
  bucket_0_4: number;
  bucket_5_6: number;
  bucket_7_8: number;
  bucket_9_10: number;
  globalAverage: number | null;
  evaluatedProjectCount: number;
  totalProjectCount: number;
}

/** Somando todos os eventos que o usuário gerencia. */
export interface HomeInsightsOverview {
  scoreDistribution: HomeScoreDistribution;
  completion: { completed: number; pending: number; absent: number };
  evaluatorRanking: EvaluatorRankingItem[];
}

/** "active" = sendo preenchidas agora; "recent" = fallback com as últimas enviadas. */
export interface HomeActiveEvaluations {
  mode: "active" | "recent";
  items: ActiveEvaluationItem[];
}
