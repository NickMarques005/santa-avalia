import { useMemo, useState } from "react";
import useFilter from "@/shared/hooks/controls/useFilter";
import useSorter from "@/shared/hooks/controls/useSorter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import type { EvaluationStatus } from "@/features/evaluations/types/evaluation.types";
import type { RenderViewType } from "@/shared/types/controls/view.types";

export type EvaluationSortOrder = "recent" | "oldest";
export type EvaluationPeriod = "any" | "7d" | "30d" | "90d";

const STATUS_VALUES: EvaluationStatus[] = [
  "available",
  "overdue",
  "in_progress",
  "completed",
  "not_evaluated",
  "no_show",
];
const SORT_VALUES: EvaluationSortOrder[] = ["recent", "oldest"];
const PERIOD_VALUES: EvaluationPeriod[] = ["any", "7d", "30d", "90d"];

const PERIOD_DAYS: Record<Exclude<EvaluationPeriod, "any">, number> = {
  "7d": 7,
  "30d": 30,
  "90d": 90,
};

export function useEvaluationsOverviewControls(
  evaluations: BaseEvaluationItem[],
  searchTerm: string,
) {
  const statusFilterHook = useFilter<EvaluationStatus | "all">({
    initialValue: "all",
    allowedValues: [...STATUS_VALUES, "all"],
    storageKey: "evaluations-overview:status",
    allowUndefined: false,
  });

  const sorterHook = useSorter<EvaluationSortOrder>({
    initialValue: "recent",
    allowedValues: SORT_VALUES,
    storageKey: "evaluations-overview:sort",
    allowUndefined: false,
  });

  const periodFilterHook = useFilter<EvaluationPeriod>({
    initialValue: "any",
    allowedValues: PERIOD_VALUES,
    storageKey: "evaluations-overview:period",
    allowUndefined: false,
  });

  const viewToggle = useViewToggle<RenderViewType>({ initialValue: "grid" });

  const [eventFilter, setEventFilter] = useState<string[]>([]);

  const eventOptions = useMemo(() => {
    const seen = new Map<string, string>();
    evaluations.forEach((e) => {
      if (!seen.has(e.eventId)) seen.set(e.eventId, e.eventName ?? e.eventId);
    });
    return Array.from(seen.entries()).map(([value, label]) => ({
      value,
      label,
    }));
  }, [evaluations]);

  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    evaluations.forEach((e) => {
      if (e.status) counts[e.status] = (counts[e.status] ?? 0) + 1;
    });
    return counts;
  }, [evaluations]);

  const byStatus = useMemo(() => {
    if (statusFilterHook.selected === "all") return evaluations;
    return evaluations.filter((e) => e.status === statusFilterHook.selected);
  }, [evaluations, statusFilterHook.selected]);

  const byPeriod = useMemo(() => {
    if (periodFilterHook.selected === "any") return byStatus;
    const days = PERIOD_DAYS[periodFilterHook.selected];
    const since = Date.now() - days * 86_400_000;
    return byStatus.filter((e) => new Date(e.updatedAt).getTime() >= since);
  }, [byStatus, periodFilterHook.selected]);

  const byEvent = useMemo(() => {
    if (eventFilter.length === 0) return byPeriod;
    return byPeriod.filter((e) => eventFilter.includes(e.eventId));
  }, [byPeriod, eventFilter]);

  const bySearch = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return byEvent;
    return byEvent.filter(
      (e) =>
        e.title.toLowerCase().includes(term) ||
        e.projectName?.toLowerCase().includes(term) ||
        e.eventName?.toLowerCase().includes(term),
    );
  }, [byEvent, searchTerm]);

  const filteredEvaluations = useMemo(() => {
    const sorted = [...bySearch];
    sorted.sort((a, b) => {
      const ta = new Date(a.updatedAt).getTime();
      const tb = new Date(b.updatedAt).getTime();
      return sorterHook.selected === "recent" ? tb - ta : ta - tb;
    });
    return sorted;
  }, [bySearch, sorterHook.selected]);

  return {
    statusFilter: statusFilterHook.selected,
    setStatusFilter: statusFilterHook.onChange,
    sortOrder: sorterHook.selected,
    setSortOrder: sorterHook.onChange,
    periodFilter: periodFilterHook.selected,
    setPeriodFilter: periodFilterHook.onChange,
    view: viewToggle.selected ?? "grid",
    setView: viewToggle.onChange,
    eventFilter,
    setEventFilter,
    eventOptions,
    statusCounts,
    filteredEvaluations,
  };
}
