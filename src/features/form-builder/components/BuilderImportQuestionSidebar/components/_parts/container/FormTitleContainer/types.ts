import { FormType } from "@/features/form/types/form.types";

export interface FormTitleContainerProps {
  formTitle: string;
  formType?: FormType;
  itemsCount: number;
  selectedCount: number;
  isExpanded: boolean;
  onToggleExpand: () => void;
}