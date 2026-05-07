import { FormQuestionType } from "@/shared/types/features/form/form-question-config.types";
export interface ToolboxItemMobileProps {
  type: FormQuestionType;
  label: string;
  icon: ReactNode;
  onAdd: () => void;
}