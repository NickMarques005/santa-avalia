import { useMemo } from "react";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { useSorter } from "@/shared/hooks/controls/useSorter";
import { EditDisciplineItem } from "@/features/events/types/edit/discipline/discipline.types";
import { DisciplineTypeFilterValue } from "../constants/disciplineTypeFilter.options";
import { DisciplineLinkageFilterValue } from "../constants/disciplineLinkageFilter.options";
import { DisciplineSortValue } from "../constants/disciplineSorter.options";

export function useEventDisciplineControls(disciplines: EditDisciplineItem[]) {
  const searchControls = useSearchInput({ debounceMs: 300 });

  const typeFilterControls = useFilter<DisciplineTypeFilterValue>({
    allowUndefined: false,
    initialValue: "all",
  });

  const linkageFilterControls = useFilter<DisciplineLinkageFilterValue>({
    allowUndefined: false,
    initialValue: "all",
  });

  const sorterControls = useSorter<DisciplineSortValue>({
    allowUndefined: false,
    initialValue: "nameAsc",
  });

  const isFilterActive =
    !!searchControls.debouncedSearch ||
    typeFilterControls.selected !== "all" ||
    linkageFilterControls.selected !== "all";

  const filteredItems = useMemo(() => {
    let result = [...disciplines];

    if (searchControls.debouncedSearch) {
      const q = searchControls.debouncedSearch.toLowerCase();
      result = result.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          (d.description ?? "").toLowerCase().includes(q),
      );
    }

    if (typeFilterControls.selected !== "all") {
      const wantsTemplate = typeFilterControls.selected === "template";
      result = result.filter((d) => !!d.isTemplate === wantsTemplate);
    }

    if (linkageFilterControls.selected !== "all") {
      const wantsLinked = linkageFilterControls.selected === "linked";
      result = result.filter((d) => (d.projectsCount > 0) === wantsLinked);
    }

    if (sorterControls.selected === "nameDesc") {
      result.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sorterControls.selected === "mostProjects") {
      result.sort((a, b) => b.projectsCount - a.projectsCount);
    } else if (sorterControls.selected === "recent") {
      result.sort(
        (a, b) =>
          new Date(b.updatedAt ?? b.createdAt ?? 0).getTime() -
          new Date(a.updatedAt ?? a.createdAt ?? 0).getTime(),
      );
    } else {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [
    disciplines,
    searchControls.debouncedSearch,
    typeFilterControls.selected,
    linkageFilterControls.selected,
    sorterControls.selected,
  ]);

  return {
    searchControls,
    typeFilterControls,
    linkageFilterControls,
    sorterControls,
    isFilterActive,
    filteredItems,
  };
}