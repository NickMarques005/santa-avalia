import { FormPrintOptions, PrintableQuestion } from "@/features/form/types/form-print.types";

export interface PrintableFormQuestionProps {
  question: PrintableQuestion;
  options: FormPrintOptions;
}