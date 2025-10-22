import { FormStatus } from "@/shared/types/features/form/form.types";
import { ChangeEvent } from "react";
import { FormSortType } from "../../../../../components/shared/FormSortDropdown/types";

type SearchProps = {
  value: string;
  onSearch: () => void;
  onSearchChange: (value: string | ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
};

type ActionProps = {
  onSimpleExportForm: () => void;
  onVisualizeChangeHistory: () => void;
}

type StatusProps = {
  selected: FormStatus;
  onChange: (value: FormStatus) => void;
}

type SortProps = {
  selected: FormSortType;
  onChange: (value: FormSortType) => void;
}

export type ProjectFormsToolbarProps = {
  search: SearchProps;
  actions: ActionProps;
  status: StatusProps;
  sort: SortProps;
}
