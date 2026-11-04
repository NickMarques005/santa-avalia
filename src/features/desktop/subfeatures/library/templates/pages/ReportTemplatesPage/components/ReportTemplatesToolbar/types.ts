import { FilterOption } from "@/shared/types/components/filter.types";
import { TemplateSortType } from "@/features/templates/constants/templateSortDropdown.options";
import { TemplateOwnershipFilter } from "@/features/templates/types/template-ownership.types";
import type { ReportFormatFilterValue, ReportTypeFilterValue } from "@/features/reports/types/reportList.types";

export interface ReportTemplatesToolbarProps {
  sort: { selected: TemplateSortType; onChange: (value: TemplateSortType | string | null | undefined) => void };
  ownership: {
    selected: TemplateOwnershipFilter;
    onChange: (value: TemplateOwnershipFilter | string | null | undefined) => void;
    options: FilterOption<TemplateOwnershipFilter>[];
  };
  reportType: { selected: ReportTypeFilterValue; onChange: (value: ReportTypeFilterValue | string | null | undefined) => void };
  format: { selected: ReportFormatFilterValue; onChange: (value: ReportFormatFilterValue | string | null | undefined) => void };
  activeFilterCount: number;
  onResetFilters: () => void;
}
