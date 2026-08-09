import { useMemo } from "react";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { useSorter } from "@/shared/hooks/controls/useSorter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import { EditProjectItem } from "@/features/events/types/edit/project/edit-project.types";
import { ProjectStatusFilterValue } from "../constants/projectStatusFilter.options";

export type ProjectSortValue = "recent" | "name_asc" | "grade";
export type ProjectViewType = "grid" | "list";

export function useEventProjectControls(projects: EditProjectItem[]) {
  const searchControls = useSearchInput({ debounceMs: 300 });

  const statusFilterControls = useFilter<ProjectStatusFilterValue>({
    allowUndefined: false,
    initialValue: "all",
  });

  const disciplineFilterControls = useFilter<string>({
    allowUndefined: false,
    initialValue: "all",
  });

  const sorterControls = useSorter<ProjectSortValue>({
    allowUndefined: false,
    initialValue: "recent",
  });

  const viewToggleControls = useViewToggle<ProjectViewType>({
    initialValue: "grid",
  });

  const disciplineOptions = useMemo(() => {
    const unique = new Map<string, string>();
    projects.forEach((p) => {
      p.compactDisciplines?.forEach((d) => unique.set(d.id, d.name));
    });
    return [
      { label: "Todas as disciplinas", value: "all" },
      ...Array.from(unique.entries()).map(([value, label]) => ({
        label,
        value,
      })),
    ];
  }, [projects]);

  const isFilterActive =
    !!searchControls.debouncedSearch ||
    statusFilterControls.selected !== "all" ||
    disciplineFilterControls.selected !== "all";

  const filteredItems = useMemo(() => {
    let result = [...projects];

    if (searchControls.debouncedSearch) {
      const q = searchControls.debouncedSearch.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.description ?? "").toLowerCase().includes(q) ||
          p.groupMembers.some((m) => m.name.toLowerCase().includes(q)),
      );
    }

    if (statusFilterControls.selected !== "all") {
      result = result.filter((p) => p.status === statusFilterControls.selected);
    }

    if (disciplineFilterControls.selected !== "all") {
      result = result.filter((p) =>
        p.compactDisciplines?.some(
          (d) => d.id === disciplineFilterControls.selected,
        ),
      );
    }

    if (sorterControls.selected === "name_asc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sorterControls.selected === "grade") {
      result.sort((a, b) => (b.avgGrade ?? -1) - (a.avgGrade ?? -1));
    } else {
      result.sort(
        (a, b) =>
          new Date(b.updatedAt ?? b.createdAt ?? 0).getTime() -
          new Date(a.updatedAt ?? a.createdAt ?? 0).getTime(),
      );
    }

    return result;
  }, [
    projects,
    searchControls.debouncedSearch,
    statusFilterControls.selected,
    disciplineFilterControls.selected,
    sorterControls.selected,
  ]);

  return {
    searchControls,
    statusFilterControls,
    disciplineFilterControls,
    disciplineOptions,
    sorterControls,
    viewToggleControls,
    isFilterActive,
    filteredItems,
  };
}