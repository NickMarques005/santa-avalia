import { useMemo } from "react";
import { useSorter } from "@/shared/hooks/controls/useSorter";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { TemplateSortType } from "@/shared/constants/options/dropdown/templates/templateSortDropdown.options";
import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";
import { TemplateOwnershipFilter } from "@/features/templates/types/template-ownership.types";
import { getTemplateOwnershipOptions } from "@/shared/constants/options/dropdown/templates/templateOwnership.options";

interface UseDisciplineTemplatesControlsParams {
  items: TemplateDiscipline[];
  userId?: string;
}

const ownershipFilterValues: readonly TemplateOwnershipFilter[] = [
  "all",
  "mine",
];

function getDisciplineAuthorId(item: TemplateDiscipline): string | undefined {
  return (item as unknown as { createdBy?: { id?: string } }).createdBy?.id;
}

function sortDisciplines(
  items: TemplateDiscipline[],
  sort: TemplateSortType,
): TemplateDiscipline[] {
  const sorted = [...items];
  switch (sort) {
    case "updatedAt":
      return sorted.sort((a, b) =>
        (b.updatedAt ?? "").localeCompare(a.updatedAt ?? ""),
      );
    case "nameAsc":
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case "nameDesc":
      return sorted.sort((a, b) => b.name.localeCompare(a.name));
    case "mostUsed":
      return sorted.sort((a, b) => b.usageCount - a.usageCount);
    default:
      return sorted;
  }
}

export function useDisciplineTemplateControls({
  items = [],
  userId,
}: UseDisciplineTemplatesControlsParams) {
  const sorter = useSorter<TemplateSortType>({
    initialValue: "mostUsed",
    allowUndefined: false,
  });

  const ownershipFilter = useFilter<TemplateOwnershipFilter>({
    initialValue: "all",
    allowedValues: ownershipFilterValues,
    allowUndefined: false,
  });

  const ownershipOptions = useMemo(
    () =>
      getTemplateOwnershipOptions({
        items,
        getAuthorId: getDisciplineAuthorId,
        currentUserId: userId,
      }),
    [items, userId],
  );

  const filteredItems = useMemo(() => {
    if (ownershipFilter.selected !== "mine" || !userId) return items;
    return items.filter((item) => getDisciplineAuthorId(item) === userId);
  }, [items, ownershipFilter.selected, userId]);

  const processedItems = useMemo(
    () => sortDisciplines(filteredItems, sorter.selected),
    [filteredItems, sorter.selected],
  );

  return {
    items: processedItems,
    sort: {
      selected: sorter.selected,
      onChange: sorter.onChange,
    },
    ownership: {
      selected: ownershipFilter.selected,
      onChange: ownershipFilter.onChange,
      options: ownershipOptions,
    },
  } as const;
}
