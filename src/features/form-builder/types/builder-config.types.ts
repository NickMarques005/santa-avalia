import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";
import { FormQuestion } from "@/shared/types/features/form/form-content.types";
import {
  QuestionValidationConfig,
  ChoiceOptionItem,
  QuestionOptionsConfig,
  LinearScaleConfig,
  RatingScaleConfig,
  QuestionGridConfig,
  QuestionFileConfig,
} from "@/shared/types/features/form/form-question-config.types";

// Configuração base de questão do builder
export interface BuilderQuestionConfigBase extends Omit<FormQuestion, 'questionType'> {
  // Herda tudo de FormQuestion (id, order, type: "question", activeFeatures, etc)
  // Mas permite sobrescrever questionType nos tipos específicos
}

/**
 * Configurações específicas por tipo de questão
 * Cada uma tem seu questionType específico
 */
export interface BuilderShortTextConfig extends BuilderQuestionConfigBase {
  questionType: "short_text";
  placeholder?: string;
  validation?: QuestionValidationConfig;
}

export interface BuilderLongTextConfig extends BuilderQuestionConfigBase {
  questionType: "long_text";
  placeholder?: string;
  validation?: QuestionValidationConfig;
}

export interface BuilderMultipleChoiceConfig extends BuilderQuestionConfigBase {
  questionType: "multiple_choice";
  options: ChoiceOptionItem[];
  optionsConfig?: QuestionOptionsConfig;
}

export interface BuilderCheckboxConfig extends BuilderQuestionConfigBase {
  questionType: "checkboxes";
  options: ChoiceOptionItem[];
  optionsConfig?: QuestionOptionsConfig;
  validation?: QuestionValidationConfig;
}

export interface BuilderDropdownConfig extends BuilderQuestionConfigBase {
  questionType: "dropdown";
  options: ChoiceOptionItem[];
  placeholder?: string;
  optionsConfig?: QuestionOptionsConfig;
}

export interface BuilderLinearScaleConfig extends BuilderQuestionConfigBase {
  questionType: "linear_scale";
  scale: LinearScaleConfig;
}

export interface BuilderRatingConfig extends BuilderQuestionConfigBase {
  questionType: "rating";
  scale: RatingScaleConfig;
}

export interface BuilderDateConfig extends BuilderQuestionConfigBase {
  questionType: "date";
  placeholder?: string;
  validation?: QuestionValidationConfig;
}

export interface BuilderTimeConfig extends BuilderQuestionConfigBase {
  questionType: "time";
  placeholder?: string;
  validation?: QuestionValidationConfig;
}

export interface BuilderEmailConfig extends BuilderQuestionConfigBase {
  questionType: "email";
  placeholder?: string;
  validation?: QuestionValidationConfig;
}

export interface BuilderNumberConfig extends BuilderQuestionConfigBase {
  questionType: "number";
  placeholder?: string;
  min?: number;
  max?: number;
  step?: number;
  validation?: QuestionValidationConfig;
}

export interface BuilderFileConfig extends BuilderQuestionConfigBase {
  questionType: "file_upload";
  fileConfig: QuestionFileConfig;
}

export interface BuilderSignatureConfig extends BuilderQuestionConfigBase {
  questionType: "signature";
}

export interface BuilderMultipleChoiceGridConfig extends BuilderQuestionConfigBase {
  questionType: "multiple_choice_grid";
  grid: QuestionGridConfig;
  validation?: QuestionValidationConfig;
}

export interface BuilderCheckboxGridConfig extends BuilderQuestionConfigBase {
  questionType: "checkbox_grid";
  grid: QuestionGridConfig;
  validation?: QuestionValidationConfig;
}

/**
 * União de todos os tipos de configuração do builder
 */
export type BuilderQuestionConfig =
  | BuilderShortTextConfig
  | BuilderLongTextConfig
  | BuilderMultipleChoiceConfig
  | BuilderCheckboxConfig
  | BuilderDropdownConfig
  | BuilderLinearScaleConfig
  | BuilderRatingConfig
  | BuilderDateConfig
  | BuilderTimeConfig
  | BuilderEmailConfig
  | BuilderNumberConfig
  | BuilderFileConfig
  | BuilderSignatureConfig
  | BuilderMultipleChoiceGridConfig
  | BuilderCheckboxGridConfig;

// Props base para todos os field components
export interface BuilderFieldBaseProps<T extends BuilderQuestionConfig> {
  sectionId: string;
  fieldConfig: T;
  isRequired?: boolean;
  isSelected?: boolean;
  preview?: boolean;
  themeColor?: FormThemeColor;
  className?: string;
}

// Props para o wrapper que aceita qualquer BuilderQuestionConfig
export interface BuilderQuestionFieldWrapperProps {
  sectionId: string;
  config: BuilderQuestionConfig; // Aceita qualquer BuilderQuestionConfig (que é FormQuestion)
  isRequired: boolean;
  isSelected: boolean;
  children: React.ReactNode;
  maxContainerWidth?: number;
  className?: string;
  themeColor?: FormThemeColor;
  preview?: boolean;
}

// Type Guards
export function isBuilderDateConfig(
  config: BuilderQuestionConfig
): config is BuilderDateConfig {
  return config.questionType === "date";
}

export function isBuilderOptionsConfig(
  config: BuilderQuestionConfig
): config is BuilderMultipleChoiceConfig | BuilderCheckboxConfig | BuilderDropdownConfig {
  return ["multiple_choice", "checkboxes", "dropdown"].includes(config.questionType);
}

export function isBuilderGridConfig(
  config: BuilderQuestionConfig
): config is BuilderMultipleChoiceGridConfig | BuilderCheckboxGridConfig {
  return ["multiple_choice_grid", "checkbox_grid"].includes(config.questionType);
}

export function isBuilderTextConfig(
  config: BuilderQuestionConfig
): config is BuilderShortTextConfig | BuilderLongTextConfig {
  return ["short_text", "long_text"].includes(config.questionType);
}

/**
 * Converte FormQuestion para BuilderQuestionConfig
 * Útil quando pega dados do store
 */
export function formQuestionToBuilderConfig(
  question: FormQuestion
): BuilderQuestionConfig {
  // FormQuestion já tem a estrutura correta, apenas type cast
  return question as BuilderQuestionConfig;
}

/**
 * Converte BuilderQuestionConfig para FormQuestion
 * Útil quando salva dados no store (embora sejam compatíveis)
 */
export function builderConfigToFormQuestion(
  config: BuilderQuestionConfig
): FormQuestion {
  // São compatíveis, apenas type cast
  return config as FormQuestion;
}