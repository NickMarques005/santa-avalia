import { FormPrintOptions, PrintableQuestion } from "@/features/form/types/form-print.types";

export interface PrintableGridQuestionProps {
  question: PrintableQuestion;
  options: FormPrintOptions;
}