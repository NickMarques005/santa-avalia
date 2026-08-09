import { DateConfig, FormQuestionFeature, GridConfig, OptionsConfig, ValidationConfig } from "@/features/form/types/form-question-config.types";
import { FormQuestionType } from "@/features/form/types/form.types";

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
