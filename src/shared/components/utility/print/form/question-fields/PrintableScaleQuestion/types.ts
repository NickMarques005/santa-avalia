import { FormPrintOptions, PrintableQuestion } from "@/shared/types/form/form-print.types";

export interface PrintableScaleQuestionProps {
  question: PrintableQuestion;
  options: FormPrintOptions;
}