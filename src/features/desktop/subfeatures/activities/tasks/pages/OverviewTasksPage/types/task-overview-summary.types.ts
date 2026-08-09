import type { IconType } from "react-icons";

export interface CompletionHistoryPoint {
  label: string;
  value: number;
}

export interface TasksOverviewSummary {
  pendingCount: number;
  criticalCount: number;
  dueTodayCount: number;
  newTasksCount: number;
  upcomingDueCount: number;
  overdueCount: number;
  completionRate: number;
  completionDeltaPct: number;
  completionHistory: CompletionHistoryPoint[];
}

export interface WeeklyHighlightStat {
  key: string;
  icon: IconType;
  value: number;
  label: string;
  sublabel: string;
}