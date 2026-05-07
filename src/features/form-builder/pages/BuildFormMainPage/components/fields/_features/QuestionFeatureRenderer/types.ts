import { DateConfig, FormQuestionFeature, GridConfig, OptionsConfig, ValidationConfig } from "@/shared/types/features/form/form-question-config.types";
import { FormQuestionType } from "@/shared/types/features/form/form.types";

export interface QuestionFeatureRendererProps {
  questionId: string;
  questionType: FormQuestionType;
  activeFeatures: FormQuestionFeature[];
  validation?: ValidationConfig;
  dateConfig?: DateConfig;
  optionsConfig?: OptionsConfig;
  gridConfig?: GridConfig;
  onValidationChange?: (validation: ValidationConfig) => void;
  onDateConfigChange?: (dateConfig: DateConfig) => void;
  onOptionsConfigChange?: (optionsConfig: OptionsConfig) => void;
  onGridConfigChange?: (gridConfig: GridConfig) => void;
  theme?: string;
}
