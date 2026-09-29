import { useSorter } from "@/shared/hooks/controls/useSorter";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { TemplateSortType } from "@/features/templates/constants/templateSortDropdown.options";
import { TemplateOwnershipFilter } from "@/features/templates/types/template-ownership.types";

const ownershipFilterValues: readonly TemplateOwnershipFilter[] = ["all", "mine"];

// Filtro/sort de verdade acontece no backend (useListTemplateForms) — este
// hook só possui o estado dos controles de FormTemplatesToolbar. As
// contagens do filtro de ownership (pra montar `options` com counts) só
// existem depois que a query roda, então ficam por conta de quem chama este
// hook (ver FormTemplatesPageLayout.tsx + getTemplateOwnershipOptions),
// mesmo padrão de useDisciplineTemplateControls.
export function useFormTemplateControls() {
  const sorter = useSorter<TemplateSortType>({
    initialValue: "mostUsed",
    allowUndefined: false,
  });

  const ownershipFilter = useFilter<TemplateOwnershipFilter>({
    initialValue: "all",
    allowedValues: ownershipFilterValues,
    allowUndefined: false,
  });

  return {
    sort: {
      selected: sorter.selected,
      onChange: sorter.onChange,
    },
    ownership: {
      selected: ownershipFilter.selected,
      onChange: ownershipFilter.onChange,
    },
  } as const;
}
