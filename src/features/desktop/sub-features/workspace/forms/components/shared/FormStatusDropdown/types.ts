import { FormStatus } from "@/shared/types/features/form/form.types";

export interface FormStatusDropdownProps {
  selected: FormStatus;
  onChange: (value: FormStatus) => void;
};