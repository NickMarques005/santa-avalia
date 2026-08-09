import { FormPrintOptions, PrintableQuestion } from "@/features/form/types/form-print.types";

export interface PrintableScaleQuestionProps {
  question: PrintableQuestion;
  options: FormPrintOptions;
}