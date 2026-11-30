
import CheckboxesBuilderField from "./CheckboxesBuilderField";
import ShortTextBuilderField from "./ShortTextBuilderField";
import LongTextBuilderField from "./LongTextBuilderField";
import MultipleChoiceBuilderField from "./MultipleChoiceBuilderField";
import DropdownBuilderField from "./DropdownBuilderField";
import DateBuilderField from "./DateBuilderField";
import TimeBuilderField from "./TimeBuilderField";
import EmailBuilderField from "./EmailBuilderField";
import NumberBuilderField from "./NumberBuilderField";
import FileUploadBuilderField from "./FileUploadBuilderField";
import GridCheckboxBuilderField from "./GridCheckboxBuilderField";
import GridMultipleBuilderField from "./GridMultipleBuilderField";
import LinearScaleBuilderField from "./LinearScaleBuilderField";
import RatingBuilderField from "./RatingBuilderField";
import SignatureBuilderField from "./SignatureBuilderField";
import { BuilderFieldBaseProps } from "@/features/form-builder/types/builder-config.types";
import { FormQuestionType } from "@/features/form/types/form-question-config.types";

// Cada campo recebe a config do próprio tipo; quem consulta indexa pelo questionType da questão, então o genérico fica aberto.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const FormFieldBuilderRegistry: Record<FormQuestionType, React.FC<BuilderFieldBaseProps<any>>> = {
  checkboxes: CheckboxesBuilderField,
  short_text: ShortTextBuilderField,
  long_text: LongTextBuilderField,
  multiple_choice: MultipleChoiceBuilderField,
  dropdown: DropdownBuilderField,
  date: DateBuilderField,
  time: TimeBuilderField,
  email: EmailBuilderField,
  number: NumberBuilderField,
  file_upload: FileUploadBuilderField,
  checkbox_grid: GridCheckboxBuilderField,
  multiple_choice_grid: GridMultipleBuilderField,
  linear_scale: LinearScaleBuilderField,
  rating: RatingBuilderField,
  signature: SignatureBuilderField,
} as const;

export type FormFieldTypeKey = keyof typeof FormFieldBuilderRegistry;
