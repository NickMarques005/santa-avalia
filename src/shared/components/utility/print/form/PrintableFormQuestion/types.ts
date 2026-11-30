import { FormPrintOptions, PrintableQuestion } from "@/shared/types/form/form-print.types";

export interface PrintableFormQuestionProps {
  question: PrintableQuestion;
  options: FormPrintOptions;
}