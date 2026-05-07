import { FormPrintOptions, PrintableQuestion } from "@/shared/types/features/form/form-print.types";

export interface PrintableGridQuestionProps {
  question: PrintableQuestion;
  options: FormPrintOptions;
}