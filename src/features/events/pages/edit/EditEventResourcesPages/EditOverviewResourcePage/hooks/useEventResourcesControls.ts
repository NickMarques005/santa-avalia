import { useMemo } from "react";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { useSorter } from "@/shared/hooks/controls/useSorter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import { ResourceKind, ResourceOverviewItem } from "@/features/events/types/edit/resource/resource-overview.types";

export type ResourcesTableSortValue = "recent" | "name_asc" | "type";
export type ResourcesTableViewType = "list" | "grid";

export function useResourcesTableControls(items: ResourceOverviewItem[]) {
  const searchControls = useSearchInput({ debounceMs: 300 });

  const typeFilterControls = useFilter<ResourceKind | "all">({
    allowUndefined: false,
    initialValue: "all",
  });

  const sorterControls = useSorter<ResourcesTableSortValue>({
    allowUndefined: false,
    initialValue: "recent",
  });

  const viewToggleControls = useViewToggle<ResourcesTableViewType>({
    initialValue: "list",
  });

  const isFilterActive =
    !!searchControls.debouncedSearch || typeFilterControls.selected !== "all";

  const filteredItems = useMemo(() => {
    let result = [...items];

    if (searchControls.debouncedSearch) {
      const q = searchControls.debouncedSearch.toLowerCase();
      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          (item.description ?? "").toLowerCase().includes(q),
      );
    }

    if (typeFilterControls.selected !== "all") {
      result = result.filter((item) => item.kind === typeFilterControls.selected);
    }

    if (sorterControls.selected === "name_asc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sorterControls.selected === "type") {
      result.sort((a, b) => a.kind.localeCompare(b.kind));
    } else {
      result.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    }

    return result;
  }, [items, searchControls.debouncedSearch, typeFilterControls.selected, sorterControls.selected]);

  return {
    searchControls,
    typeFilterControls,
    sorterControls,
    viewToggleControls,
    isFilterActive,
    filteredItems,
  };
}