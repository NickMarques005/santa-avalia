export type FilterOption<T extends string = string> = {
  label: string;
  value: T;
};

/**
 * Período relativo genérico — reutilizável em qualquer dropdown que filtre
 * por janela de tempo (eventos, projetos, relatórios, etc).
 */
export type RelativePeriodFilterValue =
  | "thisWeek"
  | "thisMonth"
  | "next30Days"
  | "next3Months"
  | "lastMonth"
  | "last3Months"
  | "thisYear";

/**
 * Status genérico de evento/processo — reutilizável em qualquer dropdown
 * que filtre por estágio do ciclo de vida.
 */
export type EventLifecycleFilterValue =
  | "upcoming"
  | "inProgress"
  | "completed"
  | "cancelled";

export type NextEventsSortType =
  | "dateAsc"
  | "dateDesc"
  | "nameAsc"
  | "nameDesc"
  | "members";

export type NextEventsFilterType = "all" | "thisWeek" | "thisMonth";

export type CompletedEventsSortType =
  | "dateAsc"
  | "dateDesc"
  | "nameAsc"
  | "nameDesc"
  | "members";

export type CompletedEventsFilterType =
  | "all"
  | "lastMonth"
  | "last3Months"
  | "thisYear";
