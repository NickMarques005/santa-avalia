import { EvaluationsOverviewSummary } from "../types/evaluation.overview.summary.types";

export const mockEvaluationOverviewSummary: EvaluationsOverviewSummary = {
  totalCount: 182,
  availableCount: 28,
  inProgressCount: 12,
  overdueCount: 5,
  statusCounts: {
    all: 182, available: 28, in_progress: 12, paused: 8,
    completed: 121, not_evaluated: 16, no_show: 0,
  },
};