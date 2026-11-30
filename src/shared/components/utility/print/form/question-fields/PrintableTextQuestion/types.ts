import { FormPrintOptions, PrintableQuestion } from "@/shared/types/form/form-print.types";

export interface PrintableTextQuestionProps {
  question: PrintableQuestion;
  options: FormPrintOptions;
}