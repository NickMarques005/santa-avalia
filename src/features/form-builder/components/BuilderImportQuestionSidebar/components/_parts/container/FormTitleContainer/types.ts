import { FormType } from "@/shared/types/features/form/form.types";

export interface FormTitleContainerProps {
  formTitle: string;
  formType?: FormType;
  itemsCount: number;
  selectedCount: number;
  isExpanded: boolean;
  onToggleExpand: () => void;
}