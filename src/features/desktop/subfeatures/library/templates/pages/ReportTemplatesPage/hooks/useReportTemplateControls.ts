import { useSorter } from "@/shared/hooks/controls/useSorter";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { TemplateSortType } from "@/features/templates/constants/templateSortDropdown.options";
import { TemplateOwnershipFilter } from "@/features/templates/types/template-ownership.types";
import type { ReportFormatFilterValue, ReportTypeFilterValue } from "@/features/reports/types/reportList.types";

const ownershipFilterValues: readonly TemplateOwnershipFilter[] = ["all", "mine"];

// Só o ESTADO dos controles — busca, tipo, formato, dono e ordenação são resolvidos no servidor
// (useListReportTemplates). As contagens do filtro de dono só existem depois da query, então
// quem chama monta as `options` (ver ReportTemplatesPage + getTemplateOwnershipOptions).
export function useReportTemplateControls() {
  const sorter = useSorter<TemplateSortType>({ initialValue: "mostUsed", allowUndefined: false });
  const ownership = useFilter<TemplateOwnershipFilter>({
    initialValue: "all",
    allowedValues: ownershipFilterValues,
    allowUndefined: false,
  });
  const reportType = useFilter<ReportTypeFilterValue>({ initialValue: "all", allowUndefined: false });
  const format = useFilter<ReportFormatFilterValue>({ initialValue: "all", allowUndefined: false });

  const isFilterActive = ownership.selected !== "all" || reportType.selected !== "all" || format.selected !== "all";

  const resetFilters = () => {
    ownership.reset();
    reportType.reset();
    format.reset();
  };

  return { sorter, ownership, reportType, format, isFilterActive, resetFilters } as const;
}
