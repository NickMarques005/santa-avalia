// useOverviewFormControls.ts
import { useMemo } from "react";
import useFilter from "@/shared/hooks/controls/useFilter";
import useSorter from "@/shared/hooks/controls/useSorter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import type { RenderViewType } from "@/shared/types/controls/view.types";
import {
  FORM_SORT_COMPARATORS,
  FORM_SORT_VALUES,
  FORM_TYPE_FILTER_VALUES,
  FormOverviewSortValue,
  FormTypeFilterValue,
} from "../../../../../../../form/constants/formOverview.constants";
import { FormOverviewItem } from "@/features/form/types/form.item.types";

interface UseOverviewFormControlsOptions {
  initialTypeFilter?: FormTypeFilterValue;
  initialSort?: FormOverviewSortValue;
  initialView?: RenderViewType;
  storageKeyPrefix?: string | null;
}

export function useOverviewFormControls(
  items: FormOverviewItem[],
  searchTerm: string,
  options: UseOverviewFormControlsOptions = {},
) {
  const {
    initialTypeFilter = "all",
    initialSort = "recent",
    initialView = "grid",
    storageKeyPrefix = "forms-overview",
  } = options;

  const typeFilterHook = useFilter<FormTypeFilterValue>({
    initialValue: initialTypeFilter,
    allowedValues: FORM_TYPE_FILTER_VALUES,
    storageKey: storageKeyPrefix ? `${storageKeyPrefix}:type` : null,
    allowUndefined: false,
  });

  const sorterHook = useSorter<FormOverviewSortValue>({
    initialValue: initialSort,
    allowedValues: FORM_SORT_VALUES,
    storageKey: storageKeyPrefix ? `${storageKeyPrefix}:sort` : null,
    allowUndefined: false,
  });

  const viewToggle = useViewToggle<RenderViewType>({
    initialValue: initialView,
  });

  const typeFilter = typeFilterHook.selected ?? "all";
  const sortOrder = sorterHook.selected ?? "recent";

  const byType = useMemo(() => {
    if (typeFilter === "all") return items;
    return items.filter((item) => item.type === typeFilter);
  }, [items, typeFilter]);

  const bySearch = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return byType;
    return byType.filter((item) => {
      const haystack = [
        item.title,
        item.description,
        item.type === "event" ? item.eventName : undefined,
        item.type === "event" ? item.projectName : undefined,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(term);
    });
  }, [byType, searchTerm]);

  const filteredItems = useMemo(() => {
    return [...bySearch].sort(FORM_SORT_COMPARATORS[sortOrder]);
  }, [bySearch, sortOrder]);

  // Contagens pro toggle de tipo mostrar "Todos (15) / Individuais (8) / De Projeto (7)"
  const counts = useMemo(
    () => ({
      all: items.length,
      single: items.filter((item) => item.type === "single").length,
      event: items.filter((item) => item.type === "event").length,
    }),
    [items],
  );

  const isFilterActive = typeFilter !== "all" || searchTerm.trim().length > 0;

  return {
    typeFilterControls: typeFilterHook,
    sorterControls: sorterHook,
    viewToggleControls: viewToggle,
    filteredItems,
    counts,
    isFilterActive,
  };
}