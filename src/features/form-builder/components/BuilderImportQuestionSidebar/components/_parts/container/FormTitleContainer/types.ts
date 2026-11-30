import { FormType } from "@/shared/types/form/form.types";

export interface FormTitleContainerProps {
  formTitle: string;
  formType?: FormType | "template";
  itemsCount: number;
  selectedCount: number;
  isExpanded: boolean;
  onToggleExpand: () => void;
}