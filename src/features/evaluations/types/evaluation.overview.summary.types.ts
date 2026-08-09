export interface EvaluationsOverviewSummary {
  totalCount: number;
  availableCount: number;
  inProgressCount: number;
  overdueCount: number;
  statusCounts: Record<string, number>;
}


export interface EvaluationsOverviewFeedFilters {
  eventIds?: string[];
  period?: "any" | "7d" | "30d" | "90d";
}