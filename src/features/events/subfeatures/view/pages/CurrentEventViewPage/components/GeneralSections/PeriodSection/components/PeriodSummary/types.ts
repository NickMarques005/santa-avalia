export type PeriodSummaryProps = {
  startDate: string;
  endDate?: string | null;
  /** Primeiro início e último término do dia, para eventos de um dia só. */
  dayTimeBounds?: { start: string; end: string } | null;
};
