import { LegacyTemplateSortType } from "@/features/templates/types/template-mock-sort.types";

export interface TemplateSortDropdownProps {
  selected: LegacyTemplateSortType;
  onChange: (value: LegacyTemplateSortType) => void;
};