import { FormQuestionType } from "@/features/form/types/form-question-config.types";

export interface ToolboxTopBarProps {
  onAddField: (fieldType: FormQuestionType) => void;
}