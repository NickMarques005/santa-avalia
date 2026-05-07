import { FormPrintOptions, PrintableQuestion } from "@/shared/types/features/form/form-print.types";

export interface PrintableFormQuestionProps {
  question: PrintableQuestion;
  options: FormPrintOptions;
}