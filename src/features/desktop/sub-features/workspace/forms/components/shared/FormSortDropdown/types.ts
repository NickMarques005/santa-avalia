export type FormSortType =
  | "createdAt"
  | "updatedAt"
  | "nameAsc"
  | "nameDesc"
  | "mostUsed";

export interface FormSortDropdownProps {
  selected: FormSortType;
  onChange: (value: FormSortType) => void;
};