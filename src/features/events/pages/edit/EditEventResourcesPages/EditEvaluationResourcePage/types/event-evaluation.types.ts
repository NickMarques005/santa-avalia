import type { EvaluationStatus } from "@/shared/types/evaluation/evaluation.types";

export type EventEvaluationViewType = "grid" | "list";

export type EventEvaluationSortValue =
  | "recent"
  | "oldest"
  | "gradeDesc"
  | "gradeAsc"
  | "projectAsc"
  | "evaluatorAsc";

export type EventEvaluationStatusFilterValue = "all" | EvaluationStatus;

// Marcas que a gestão aplica ou que o fluxo deixa na avaliação, independentes do status.
export type EventEvaluationFlagFilterValue = "all" | "discarded" | "locked" | "late";
