import { FormPrintOptions, PrintableQuestion } from "@/shared/types/features/form/form-print.types";

export interface PrintableChoiceQuestionProps {
  question: PrintableQuestion;
  options: FormPrintOptions;
}