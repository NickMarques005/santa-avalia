import { FormPrintOptions, PrintableQuestion } from "@/features/form/types/form-print.types";

export interface PrintableChoiceQuestionProps {
  question: PrintableQuestion;
  options: FormPrintOptions;
}