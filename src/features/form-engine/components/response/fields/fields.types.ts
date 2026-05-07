import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";
import { BuilderQuestionConfig } from "@/features/form-builder/types/builder-config.types";
import { QuestionResponseValue } from "@/shared/types/features/form/form.response.types";

// Props base para todos os fields de resposta
export interface ResponseFieldBaseProps {
  questionId: string;
  sectionId: string;
  config: BuilderQuestionConfig;
  value?: unknown; // Valor atual da resposta
  onChange?: (value: QuestionResponseValue) => void;
  readOnly?: boolean;
  showValidation?: boolean;
  validationError?: string;
  themeColor?: FormThemeColor;
  className?: string;
}