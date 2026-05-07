import { FormQuestionType } from "@/shared/types/features/form/form-question-config.types";

export interface ToolboxTopBarProps {
  onAddField: (fieldType: FormQuestionType) => void;
}