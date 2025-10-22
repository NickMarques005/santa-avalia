import { TemplateSortType } from "@/shared/constants/options/dropdown/templates/templateSortDropdown.options";

export interface TemplateSortDropdownProps {
  selected: TemplateSortType;
  onChange: (value: TemplateSortType) => void;
};