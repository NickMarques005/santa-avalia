import { TemplateSortType } from "@/features/templates/constants/templateSortDropdown.options";

export interface TemplateSortDropdownProps {
  selected: TemplateSortType;
  onChange: (value: TemplateSortType) => void;
};