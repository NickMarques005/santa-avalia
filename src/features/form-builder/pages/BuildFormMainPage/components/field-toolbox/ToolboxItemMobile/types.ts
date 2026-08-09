import { FormQuestionType } from "@/features/form/types/form-question-config.types";
export interface ToolboxItemMobileProps {
  type: FormQuestionType;
  label: string;
  icon: ReactNode;
  onAdd: () => void;
}