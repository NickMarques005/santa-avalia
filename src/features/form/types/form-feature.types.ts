// form-feature.types.ts

// Funcionalidades genéricas
export type FormGenericFeature = "description";

//  Funcionalidades de questão
export type FormQuestionFeature =
  | FormGenericFeature
  | "validation"
  | "randomizeOptions"
  | "limitOneResponsePerColumn"
  | "conditionalLogic"
  | "includeTime"
  | "includeYear";

// Features de title-description
export type FormTitleDescriptionFeature = FormGenericFeature;

// Features de image
export type FormImageFeature = FormGenericFeature | "caption";

// União de todas as features
export type FormContentFeature =
  | FormQuestionFeature
  | FormTitleDescriptionFeature
  | FormImageFeature;
