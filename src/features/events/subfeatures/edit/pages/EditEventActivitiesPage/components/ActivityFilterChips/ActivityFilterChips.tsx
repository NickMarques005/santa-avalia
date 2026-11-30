import React, { useMemo } from "react";
import { EventActivityScope } from "@/features/activities/types/activity.types";
import type { FilterOption } from "@/shared/types/components/filter.types";
import { activityScopeLabelMap } from "@/features/activities/constants/activity-scope.map.labels";
import { activityFilterIconMap } from "@/features/activities/constants/activity-filter.map.icons";
import PillFilterGroup from "@/shared/components/filter/PillFilterGroup";

const chipScopes: EventActivityScope[] = [
  "event-info",
  "project",
  "evaluation",
  "report",
  "form",
  "manage-user",
  "form-builder",
  "task",
  "resource",
  "event-settings",
];

interface ActivityFilterChipsProps {
  counts: Record<string, number>;
  total: number;
  selected: EventActivityScope | "all";
  onSelect: (scope: EventActivityScope | "all") => void;
  className?: string;
}

const ActivityFilterChips: React.FC<ActivityFilterChipsProps> = ({
  counts,
  total,
  selected,
  onSelect,
  className,
}) => {
  // só mostra chips de tipos que realmente existem no período selecionado
  const options = useMemo<FilterOption<EventActivityScope | "all">[]>(() => {
    const scopeOptions = chipScopes
      .filter((scope) => (counts[scope] ?? 0) > 0)
      .map((scope) => ({
        value: scope,
        label: activityScopeLabelMap[scope],
        icon: activityFilterIconMap[scope],
        count: counts[scope] ?? 0,
      }));

    return [
      { value: "all" as const, label: "Todos", count: total },
      ...scopeOptions,
    ];
  }, [counts, total]);

  return (
    <PillFilterGroup<EventActivityScope | "all">
      options={options}
      selected={selected}
      onChange={onSelect}
      variant="outlined"
      size="sm"
      showIcons
      showCount
      hasSlider={false}
      className={className}
    />
  );
};

export default ActivityFilterChips;
