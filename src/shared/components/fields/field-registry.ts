import ShortTextBase from "@/shared/components/fields/base/ShortTextBase";
import LongTextBase from "@/shared/components/fields/base/LongTextBase";
import DropdownBase from "@/shared/components/fields/base/DropdownBase";
import FileUploadBase from "@/shared/components/fields/base/FileUploadBase";
import GridCheckboxBase from "@/shared/components/fields/base/GridCheckboxBase";
import GridMultipleBase from "@/shared/components/fields/base/GridMultipleBase";
import LinearScaleBase from "@/shared/components/fields/base/LinearScaleBase";
import TimeFieldBase from "@/shared/components/fields/base/TimeFieldBase";
import MultipleChoiceBase from "@/shared/components/fields/base/MultipleChoiceBase";
import NumberFieldBase from "@/shared/components/fields/base/NumberFieldBase";
import EmailFieldBase from "./base/EmailFieldBase";
import DateFieldBase from "./base/DateFieldBase";
import RatingFieldBase from "./base/RatingFieldBase";
import SignatureFieldBase from "./base/SignatureFieldBase";
import { FormQuestionType } from "@/shared/types/features/form/form.types";
import CheckboxesBase from "./base/CheckboxesBase";

export const FormFieldBaseRegistry: Record<FormQuestionType, React.FC<any>> = {
  checkboxes: CheckboxesBase,
  short_text: ShortTextBase,
  long_text: LongTextBase,
  multiple_choice: MultipleChoiceBase,
  dropdown: DropdownBase,
  date: DateFieldBase,
  time: TimeFieldBase,
  email: EmailFieldBase,
  number: NumberFieldBase,
  file_upload: FileUploadBase,
  checkbox_grid: GridCheckboxBase,
  multiple_choice_grid: GridMultipleBase,
  linear_scale: LinearScaleBase,
  rating: RatingFieldBase,
  signature: SignatureFieldBase,
} as const;

export type FormFieldTypeKey = keyof typeof FormFieldBaseRegistry;
