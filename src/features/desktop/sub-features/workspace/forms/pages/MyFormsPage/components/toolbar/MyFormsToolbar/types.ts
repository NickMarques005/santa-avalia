import { ChangeEvent } from "react";
import { FormSortType } from "../../../../../components/shared/FormSortDropdown/types";
import { FormStatus } from "@/shared/types/features/form/form.types";

type SearchProps = {
  value: string;
  onSearch: () => void;
  onSearchChange: (value: string | ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
};

type StatusProps = {
  selected: FormStatus;
  onChange: (value: FormStatus) => void;
}

type ActionProps = {
  onCreateForm: () => void;
  onAttachToProject: () => void;
  onManageOptions: (value: string) => void;
}

type SortProps = {
  selected: FormSortType;
  onChange: (value: FormSortType) => void;
}

export type MyFormsToolbarProps = {
  search: SearchProps;
  actions: ActionProps;
  sort: SortProps;
  status: StatusProps;
}
