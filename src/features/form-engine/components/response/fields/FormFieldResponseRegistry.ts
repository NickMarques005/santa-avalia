import { FormQuestionType } from "@/shared/types/features/form/form-question-config.types";
import { ResponseFieldBaseProps } from "./fields.types";
import ResponseShortTextField from "./ResponseShortTextField";
import ResponseLongTextField from "./ResponseLongTextField";
import ResponseMultipleChoiceField from "./ResponseMultipleChoiceField";
import ResponseCheckboxesField from "./ResponseCheckboxesField";
import ResponseEmailField from "./ResponseEmailField";
import ResponseDropdownField from "./ResponseDropdownField";
import ResponseLinearScaleField from "./ResponseLinearScaleField";
import ResponseRatingField from "./ResponseRatingField";
import ResponseDateField from "./ResponseDateField";
import ResponseTimeField from "./ResponseTimeField";
import ResponseNumberField from "./ResponseNumberField";
import ResponseFileUploadField from "./ResponseFileUploadField";
import ResponseGridCheckboxField from "./ResponseGridCheckboxField";
import ResponseGridMultipleField from "./ResponseGridMultipleField";
import ResponseSignatureField from "./ResponseSignatureField";

// Registro de componentes de field para resposta
export const FormFieldResponseRegistry: Record<
  FormQuestionType,
  React.FC<ResponseFieldBaseProps>
> = {
  // Text Fields
  short_text: ResponseShortTextField as React.FC<ResponseFieldBaseProps>,
  long_text: ResponseLongTextField as React.FC<ResponseFieldBaseProps>,
  email: ResponseEmailField as React.FC<ResponseFieldBaseProps>,

  // Choice Fields
  multiple_choice: ResponseMultipleChoiceField as React.FC<ResponseFieldBaseProps>,
  checkboxes: ResponseCheckboxesField as React.FC<ResponseFieldBaseProps>,
  dropdown: ResponseDropdownField as React.FC<ResponseFieldBaseProps>,

  //Scale Fields
  linear_scale: ResponseLinearScaleField as React.FC<ResponseFieldBaseProps>,
  rating: ResponseRatingField as React.FC<ResponseFieldBaseProps>,

  // Date/Time Fields
  date: ResponseDateField as React.FC<ResponseFieldBaseProps>,
  time: ResponseTimeField as React.FC<ResponseFieldBaseProps>,

  // Number Field
  number: ResponseNumberField as React.FC<ResponseFieldBaseProps>,

  // File Upload
  file_upload: ResponseFileUploadField as React.FC<ResponseFieldBaseProps>,

  // Grid Fields
  checkbox_grid: ResponseGridCheckboxField as React.FC<ResponseFieldBaseProps>,
  multiple_choice_grid: ResponseGridMultipleField as React.FC<ResponseFieldBaseProps>,

  // Signature
  signature: ResponseSignatureField as React.FC<ResponseFieldBaseProps>,
} as const;

export type FormFieldResponseTypeKey = keyof typeof FormFieldResponseRegistry;

// Verifica se um tipo de questão tem componente de resposta implementado
export function hasResponseField(questionType: FormQuestionType): boolean {
  return questionType in FormFieldResponseRegistry;
}

// Obtém o componente de resposta para um tipo de questão
export function getResponseField(
  questionType: FormQuestionType
): React.FC<ResponseFieldBaseProps> | null {
  return FormFieldResponseRegistry[questionType] || null;
}

export default FormFieldResponseRegistry;