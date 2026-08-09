import { FormPrintOptions, PrintableQuestion } from "@/features/form/types/form-print.types";

export interface PrintableTextQuestionProps {
  question: PrintableQuestion;
  options: FormPrintOptions;
}