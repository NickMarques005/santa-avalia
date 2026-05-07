import { FormPrintOptions, PrintableQuestion } from "@/shared/types/features/form/form-print.types";

export interface PrintableScaleQuestionProps {
  question: PrintableQuestion;
  options: FormPrintOptions;
}