import { TemplateSortType } from "@/features/templates/constants/templateSortDropdown.options";
import { TemplateOwnershipFilter } from "@/features/templates/types/template-ownership.types";
import { FilterOption } from "@/shared/types/components/filter.types";

export interface DisciplineTemplatesToolbarProps {
  sort: {
    selected: TemplateSortType;
    onChange: (value: TemplateSortType | undefined) => void;
  };
  ownership: {
    selected: TemplateOwnershipFilter;
    onChange: (value: TemplateOwnershipFilter) => void;
    options: FilterOption<TemplateOwnershipFilter>[];
  };
}
