import { useMemo } from "react";
import { useSorter } from "@/shared/hooks/controls/useSorter";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { TemplateSortType } from "@/shared/constants/options/dropdown/templates/templateSortDropdown.options";
import { EditFormTemplateItem } from "@/features/templates/types/template-form.types";
import { TemplateOwnershipFilter } from "@/features/templates/types/template-ownership.types";
import { getTemplateOwnershipOptions } from "@/shared/constants/options/dropdown/templates/templateOwnership.options";

interface UseFormTemplatesControlsParams {
  items: EditFormTemplateItem[];
  userId?: string;
}

const ownershipFilterValues: readonly TemplateOwnershipFilter[] = [
  "all",
  "mine",
];

function sortTemplates(
  items: EditFormTemplateItem[],
  sort: TemplateSortType,
): EditFormTemplateItem[] {
  const sorted = [...items];
  switch (sort) {
    case "createdAt":
      return sorted.sort((a, b) =>
        (b.createdAt ?? "").localeCompare(a.createdAt ?? ""),
      );
    case "updatedAt":
      return sorted.sort((a, b) =>
        (b.updatedAt ?? "").localeCompare(a.updatedAt ?? ""),
      );
    case "nameAsc":
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    case "nameDesc":
      return sorted.sort((a, b) => b.title.localeCompare(a.title));
    case "mostUsed":
      return sorted.sort((a, b) => (b.usageCount ?? 0) - (a.usageCount ?? 0));
    default:
      return sorted;
  }
}

export function useFormTemplateControls({
  items = [],
  userId
}: UseFormTemplatesControlsParams) {
  const sorter = useSorter<TemplateSortType>({
    initialValue: "createdAt",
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
        getAuthorId: (item) => item.templateAddedBy?.id,
        currentUserId: userId,
      }),
    [items, userId],
  );

  const filteredItems = useMemo(() => {
    if (ownershipFilter.selected !== "mine" || !userId) return items;
    return items.filter((item) => item.templateAddedBy?.id === userId);
  }, [items, ownershipFilter.selected, userId]);

  const processedItems = useMemo(
    () => sortTemplates(filteredItems, sorter.selected),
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
