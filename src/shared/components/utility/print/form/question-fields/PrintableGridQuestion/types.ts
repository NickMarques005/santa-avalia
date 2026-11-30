import { FormPrintOptions, PrintableQuestion } from "@/shared/types/form/form-print.types";

export interface PrintableGridQuestionProps {
  question: PrintableQuestion;
  options: FormPrintOptions;
}