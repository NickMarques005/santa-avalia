import { FormType } from "@/features/form/types/form.types";

export interface FormTitleContainerProps {
  formTitle: string;
  formType?: FormType | "template";
  itemsCount: number;
  selectedCount: number;
  isExpanded: boolean;
  onToggleExpand: () => void;
}