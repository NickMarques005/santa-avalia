import { GroupedRecentForms } from "@/shared/types/features/builder/form-builder-import.types";
import { useMemo } from "react";

// Filtra grupos de formulários baseado em query de busca
export const useFormsSearch = (
  groups: GroupedRecentForms[],
  searchQuery: string
): GroupedRecentForms[] => {
  return useMemo(() => {
    if (!searchQuery.trim()) return groups;

    const query = searchQuery.toLowerCase();

    return groups
      .map((group) => ({
        ...group,
        forms: group.forms.filter((form) =>
          form.title.toLowerCase().includes(query)
        ),
      }))
      .filter((group) => group.forms.length > 0);
  }, [groups, searchQuery]);
};