import { FormQuestion } from "@/shared/types/form/form-content.types";
import { RubricResponseData } from "@/shared/types/form/form-scoring-response.types";
import { FormThemeColor } from "@/shared/types/form/form-theme.types";

export interface ResponseRubricSelectorCardProps {
  question: FormQuestion;
  value: RubricResponseData | null;
  onChange: (rubricResponse: RubricResponseData | null) => void;
  readOnly?: boolean;
  themeColor?: FormThemeColor;
  className?: string;
}