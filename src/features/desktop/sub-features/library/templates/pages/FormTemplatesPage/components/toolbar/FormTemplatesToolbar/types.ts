import { TemplateSortType } from "@/shared/constants/options/dropdown/templates/templateSortDropdown.options";
import { ChangeEvent } from "react";

export type SearchProps = {
  value: string;
  onSearch: () => void;
  onSearchChange: (value: string | ChangeEvent<HTMLInputElement>) => void;
};

export type SortProps = {
  selected: TemplateSortType;
  onChange: (value: TemplateSortType) => void;
};

export interface FormTemplatesToolbarProps {
  sort: SortProps;
  actions: {
    onImportTemplate: () => void;
    onExportSelected: () => void;
  };
}