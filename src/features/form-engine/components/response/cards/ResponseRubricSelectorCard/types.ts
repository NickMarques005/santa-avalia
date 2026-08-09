import { FormQuestion } from "@/features/form/types/form-content.types";
import { RubricResponseData } from "@/features/form/types/form-scoring-response.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface ResponseRubricSelectorCardProps {
  question: FormQuestion;
  value: RubricResponseData | null;
  onChange: (rubricResponse: RubricResponseData | null) => void;
  readOnly?: boolean;
  themeColor?: FormThemeColor;
  className?: string;
}