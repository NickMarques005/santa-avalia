import { FilterOption } from "@/shared/types/components/filter.types";
import { TemplateOwnershipFilter } from "@/features/templates/types/template-ownership.types";

export interface TemplateFilterOwnershipGroupProps {
  options: FilterOption<TemplateOwnershipFilter>[];
  selected: TemplateOwnershipFilter;
  onChange: (value: TemplateOwnershipFilter) => void;
  className?: string;
}
