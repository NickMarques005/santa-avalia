import { FormPrintOptions, PrintableQuestion } from "@/shared/types/form/form-print.types";

export interface PrintableChoiceQuestionProps {
  question: PrintableQuestion;
  options: FormPrintOptions;
}