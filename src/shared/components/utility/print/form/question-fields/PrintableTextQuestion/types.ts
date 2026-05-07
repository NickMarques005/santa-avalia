import { FormPrintOptions, PrintableQuestion } from "@/shared/types/features/form/form-print.types";

export interface PrintableTextQuestionProps {
  question: PrintableQuestion;
  options: FormPrintOptions;
}