import { useMemo } from "react";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { useSorter } from "@/shared/hooks/controls/useSorter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import { EditFormItem } from "@/features/events/types/edit/resource/resource-overview.types";
import { EventFormSortValue, EventFormStatusFilterValue, EventFormViewType } from "../types.ts/event-form.types";

export function useEventFormControls(forms: EditFormItem[]) {
  const searchControls = useSearchInput({ debounceMs: 300 });

  const statusFilterControls = useFilter<EventFormStatusFilterValue>({
    allowUndefined: false,
    initialValue: "all",
  });

  const projectFilterControls = useFilter<string>({
    allowUndefined: false,
    initialValue: "all",
  });

  const sorterControls = useSorter<EventFormSortValue>({
    allowUndefined: false,
    initialValue: "recent",
  });

  const viewToggleControls = useViewToggle<EventFormViewType>({
    initialValue: "grid",
  });

  const projectOptions = useMemo(() => {
    const unique = new Map<string, string>();
    forms.forEach((f) => {
      if (f.projectId && f.projectName) unique.set(f.projectId, f.projectName);
    });
    return [
      { label: "Todos os projetos", value: "all" },
      ...Array.from(unique.entries()).map(([value, label]) => ({
        label,
        value,
      })),
    ];
  }, [forms]);

  const isFilterActive =
    !!searchControls.debouncedSearch ||
    statusFilterControls.selected !== "all" ||
    projectFilterControls.selected !== "all";

  const filteredItems = useMemo(() => {
    let result = [...forms];

    if (searchControls.debouncedSearch) {
      const q = searchControls.debouncedSearch.toLowerCase();
      result = result.filter(
        (f) =>
          f.title.toLowerCase().includes(q) ||
          (f.description ?? "").toLowerCase().includes(q),
      );
    }

    if (statusFilterControls.selected !== "all") {
      result = result.filter((f) => f.status === statusFilterControls.selected);
    }

    if (projectFilterControls.selected !== "all") {
      result = result.filter(
        (f) => f.projectId === projectFilterControls.selected,
      );
    }

    if (sorterControls.selected === "nameAsc") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sorterControls.selected === "nameDesc") {
      result.sort((a, b) => b.title.localeCompare(a.title));
    } else if (sorterControls.selected === "mostFields") {
      result.sort((a, b) => b.fieldCount - a.fieldCount);
    } else {
      result.sort(
        (a, b) =>
          new Date(b.updatedAt ?? b.createdAt ?? 0).getTime() -
          new Date(a.updatedAt ?? a.createdAt ?? 0).getTime(),
      );
    }

    return result;
  }, [
    forms,
    searchControls.debouncedSearch,
    statusFilterControls.selected,
    projectFilterControls.selected,
    sorterControls.selected,
  ]);

  return {
    searchControls,
    statusFilterControls,
    projectFilterControls,
    projectOptions,
    sorterControls,
    viewToggleControls,
    isFilterActive,
    filteredItems,
  };
}
