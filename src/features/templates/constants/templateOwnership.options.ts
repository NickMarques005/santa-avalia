import { TemplateOwnershipFilter } from "@/features/templates/types/template-ownership.types";
import { FilterOption } from "@/shared/types/components/filter.types";

export interface TemplateOwnershipCounts {
  all: number;
  mine: number;
}

// Contagens vêm do backend (meta.counts da listagem) — não computadas
// client-side a partir do array já paginado/filtrado, que só reflete a
// página atual, não o total real de cada escopo.
export function getTemplateOwnershipOptions(
  counts: TemplateOwnershipCounts,
): FilterOption<TemplateOwnershipFilter>[] {
  return [
    { value: "all", label: "Todos", count: counts.all },
    { value: "mine", label: "Meus templates", count: counts.mine },
  ];
}
