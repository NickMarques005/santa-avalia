// form-question-config.types.ts
import { InlineImageData } from "@/shared/types/image/inline-image.types";
import { FormQuestionFeature } from "./form-feature.types";
import {
  GridWeightConfig,
  QuestionChoiceOptionWeight,
  QuestionRubric,
  QuestionWeight,
} from "./form-scoring.types";

// Tipos de questão
export type FormQuestionType =
  | "short_text"
  | "long_text"
  | "multiple_choice"
  | "checkboxes"
  | "dropdown"
  | "linear_scale"
  | "rating"
  | "file_upload"
  | "date"
  | "time"
  | "multiple_choice_grid"
  | "checkbox_grid"
  | "signature"
  | "email"
  | "number";

// Item de opção de escolha (multiple_choice, checkbox, dropdown, etc)
export interface ChoiceOptionItem {
  id: string;
  label: string;
  imageUrl?: string;
  // publicId do Cloudinary — necessário pro backend mover de temp/ pra
  // definitivo e limpar a imagem anterior ao substituir/remover.
  imageId?: string | null;
  // Peso da opção (quando scoring está habilitado)
  weight?: QuestionChoiceOptionWeight;
}

export interface QuestionOptionsConfig {
  allowOther?: boolean;
  otherLabel?: string;
  // Peso da opção "Outro" (id virtual `__other__` na pontuação; ver question-answer-validation).
  otherWeight?: QuestionChoiceOptionWeight;
}

// Validações
export type TextValidationCategory = "text" | "length" | "regex";
export type TextValidationOperator = "contains" | "not_contains" | "is_url";
export type LengthValidationOperator = "min_chars" | "max_chars";
export type RegexValidationOperator =
  | "matches"
  | "not_matches"
  | "contains"
  | "not_contains";

export interface TextValidationConfig {
  category: TextValidationCategory;
  textOperator?: TextValidationOperator;
  textValue?: string;
  lengthOperator?: LengthValidationOperator;
  lengthValue?: number;
  regexOperator?: RegexValidationOperator;
  regexPattern?: string;
  message?: string;
}

export interface DateValidationConfig {
  minDate?: string;
  maxDate?: string;
  message?: string;
}

export interface TimeValidationConfig {
  minTime?: string;
  maxTime?: string;
  message?: string;
}

export interface EmailValidationConfig {
  customRegex?: string;
  message?: string;
}

export interface NumberValidationConfig {
  min?: number;
  max?: number;
  message?: string;
}

export interface CheckboxValidationConfig {
  minSelections?: number;
  maxSelections?: number;
  message?: string;
}

export interface GridValidationConfig {
  requireAllRows?: boolean;
  message?: string;
}

export type QuestionValidationConfig =
  | TextValidationConfig
  | DateValidationConfig
  | TimeValidationConfig
  | EmailValidationConfig
  | NumberValidationConfig
  | CheckboxValidationConfig
  | GridValidationConfig;

export interface LinearScaleConfig {
  min: number;
  max: number;
  step?: number;
  minLabel?: string;
  maxLabel?: string;
}

export interface RatingScaleConfig {
  max: number;
  icon?: "star" | "heart" | "thumb";
}

export type ScaleConfig = LinearScaleConfig | RatingScaleConfig;

export interface QuestionGridConfig {
  rows: string[];
  cols: string[];
}

export interface QuestionFileConfig {
  maxFiles: number;
  allowedTypes: string[];
  maxSizeMB: number;
}

export type ConditionOperator =
  | "equals"
  | "not_equals"
  | "contains"
  | "not_contains"
  | "gt"
  | "gte"
  | "lt"
  | "lte"
  | "is_answered"
  | "is_empty";

// Questões de escolha comparam pelo id da opção (nunca pelo rótulo).
// `is_answered`/`is_empty` não usam `value`.
export interface FormCondition {
  questionId: string;
  operator: ConditionOperator;
  value?: string | number | boolean;
}

export interface ConditionGroup {
  match: "all" | "any";
  conditions: FormCondition[];
}

// Legado: um array puro de condições equivale a `{ match: "all" }`.
export type VisibilityRule = ConditionGroup | FormCondition[];

// Estrutura principal da questão
export interface QuestionStructure {
  questionType: FormQuestionType;

  /* dados visíveis da questão */
  question: string;
  description?: string;
  isRequired?: boolean;

  /* imagem inline (opcional) */
  hasInlineImage?: boolean;
  inlineImage?: InlineImageData;

  /* configurações específicas por tipo (podem ou não existir dependendo do type) */
  placeholder?: string;
  options?: ChoiceOptionItem[];
  optionsConfig?: QuestionOptionsConfig;
  validation?: QuestionValidationConfig;
  scale?: ScaleConfig;
  fileConfig?: QuestionFileConfig;

  // configurações de grid
  grid?: QuestionGridConfig;
  gridWeights?: GridWeightConfig;

  min?: number;
  max?: number;
  step?: number;

  /* lógica condicional */
  conditional?: {
    visibleIf?: VisibilityRule;
  };

  weight?: QuestionWeight; // Nível de peso da questão para nota
  rubric?: QuestionRubric; // Rubricas da questão

  /* metadados livres */
  meta?: Record<string, unknown>;
}

/* Type guards para QuestionStructure */
export function questionHasOptions(
  q: QuestionStructure,
): q is QuestionStructure & { options: ChoiceOptionItem[] } {
  return ["multiple_choice", "checkboxes", "dropdown"].includes(q.questionType);
}

export function questionHasGrid(
  q: QuestionStructure,
): q is QuestionStructure & { grid: QuestionGridConfig } {
  return ["multiple_choice_grid", "checkbox_grid"].includes(q.questionType);
}

export function questionHasLinearScale(
  q: QuestionStructure,
): q is QuestionStructure & { scale: LinearScaleConfig } {
  return q.questionType === "linear_scale";
}

export function questionHasRating(
  q: QuestionStructure,
): q is QuestionStructure & { scale: RatingScaleConfig } {
  return q.questionType === "rating";
}

export function questionHasFileConfig(
  q: QuestionStructure,
): q is QuestionStructure & { fileConfig: QuestionFileConfig } {
  return q.questionType === "file_upload";
}

export function questionHasTextValidation(
  q: QuestionStructure,
): q is QuestionStructure & { validation: TextValidationConfig } {
  return ["short_text", "long_text"].includes(q.questionType);
}

// Config isolada da questão
export interface QuestionConfigBase {
  id: string;
  type: FormQuestionType;
  question: string;
  description?: string;
  isRequired?: boolean;
  hasInlineImage?: boolean;
  inlineImage?: InlineImageData;
  activeFeatures?: FormQuestionFeature[];
  meta?: Record<string, unknown>;
}

/* variantes específicas */
export interface ShortTextQuestionConfig extends QuestionConfigBase {
  type: "short_text";
  placeholder?: string;
  validation?: TextValidationConfig;
}

export interface LongTextQuestionConfig extends QuestionConfigBase {
  type: "long_text";
  placeholder?: string;
  validation?: TextValidationConfig;
}

export interface MultipleChoiceQuestionConfig extends QuestionConfigBase {
  type: "multiple_choice";
  options: ChoiceOptionItem[];
  optionsConfig?: QuestionOptionsConfig;
}

export interface CheckboxesQuestionConfig extends QuestionConfigBase {
  type: "checkboxes";
  options: ChoiceOptionItem[];
  optionsConfig?: QuestionOptionsConfig;
  validation?: CheckboxValidationConfig;
}

export interface DropdownQuestionConfig extends QuestionConfigBase {
  type: "dropdown";
  options: ChoiceOptionItem[];
  placeholder?: string;
  optionsConfig?: QuestionOptionsConfig;
}

export interface LinearScaleQuestionConfig extends QuestionConfigBase {
  type: "linear_scale";
  scale: LinearScaleConfig;
}

export interface RatingQuestionConfig extends QuestionConfigBase {
  type: "rating";
  scale: RatingScaleConfig;
}

export interface DateQuestionConfig extends QuestionConfigBase {
  type: "date";
  placeholder?: string;
  validation?: DateValidationConfig;
}

export interface TimeQuestionConfig extends QuestionConfigBase {
  type: "time";
  placeholder?: string;
  validation?: TimeValidationConfig;
}

export interface EmailQuestionConfig extends QuestionConfigBase {
  type: "email";
  placeholder?: string;
  validation?: EmailValidationConfig;
}

export interface NumberQuestionConfig extends QuestionConfigBase {
  type: "number";
  placeholder?: string;
  min?: number;
  max?: number;
  step?: number;
  validation?: NumberValidationConfig;
}

export interface FileUploadQuestionConfig extends QuestionConfigBase {
  type: "file_upload";
  fileConfig: QuestionFileConfig;
}

export interface SignatureQuestionConfig extends QuestionConfigBase {
  type: "signature";
}

export interface MultipleChoiceGridQuestionConfig extends QuestionConfigBase {
  type: "multiple_choice_grid";
  grid: QuestionGridConfig;
  validation?: GridValidationConfig;
}

export interface CheckboxGridQuestionConfig extends QuestionConfigBase {
  type: "checkbox_grid";
  grid: QuestionGridConfig;
  validation?: GridValidationConfig;
}

/* união de configs */
export type QuestionConfig =
  | ShortTextQuestionConfig
  | LongTextQuestionConfig
  | MultipleChoiceQuestionConfig
  | CheckboxesQuestionConfig
  | DropdownQuestionConfig
  | LinearScaleQuestionConfig
  | RatingQuestionConfig
  | DateQuestionConfig
  | TimeQuestionConfig
  | EmailQuestionConfig
  | NumberQuestionConfig
  | FileUploadQuestionConfig
  | SignatureQuestionConfig
  | MultipleChoiceGridQuestionConfig
  | CheckboxGridQuestionConfig;

/* type-guards para QuestionConfig */
export function questionConfigHasOptions(
  cfg: QuestionConfig,
): cfg is
  | MultipleChoiceQuestionConfig
  | CheckboxesQuestionConfig
  | DropdownQuestionConfig {
  return ["multiple_choice", "checkboxes", "dropdown"].includes(cfg.type);
}

export function questionConfigHasGrid(
  cfg: QuestionConfig,
): cfg is MultipleChoiceGridQuestionConfig | CheckboxGridQuestionConfig {
  return ["multiple_choice_grid", "checkbox_grid"].includes(cfg.type);
}

export function questionConfigHasLinearScale(
  cfg: QuestionConfig,
): cfg is LinearScaleQuestionConfig {
  return cfg.type === "linear_scale";
}

export function questionConfigHasRating(
  cfg: QuestionConfig,
): cfg is RatingQuestionConfig {
  return cfg.type === "rating";
}

export function questionConfigHasFileConfig(
  cfg: QuestionConfig,
): cfg is FileUploadQuestionConfig {
  return cfg.type === "file_upload";
}

export function questionConfigHasTextValidation(
  cfg: QuestionConfig,
): cfg is ShortTextQuestionConfig | LongTextQuestionConfig {
  return ["short_text", "long_text"].includes(cfg.type);
}

// Helpers para configuração de pesos

// Verifica se questão pode ter pesos de opções (choice weights)
export function questionHasChoiceWeights(
  q: QuestionStructure | QuestionConfig,
): boolean {
  return ["multiple_choice", "checkboxes", "dropdown"].includes(
    "questionType" in q ? q.questionType : q.type,
  );
}

// Verifica se questão pode ter pesos de grid
export function questionHasGridWeights(
  q: QuestionStructure | QuestionConfig,
): boolean {
  return ["multiple_choice_grid", "checkbox_grid"].includes(
    "questionType" in q ? q.questionType : q.type,
  );
}

// Verifica se questão é baseada em escala (auto-calculável)
export function questionHasScaleScoring(
  q: QuestionStructure | QuestionConfig,
): boolean {
  return ["linear_scale", "rating"].includes(
    "questionType" in q ? q.questionType : q.type,
  );
}
