import { FormPrintOptions } from "@/shared/types/form/form-print.types";

export interface PrintOptionsContentProps {
  options: FormPrintOptions;
  onOptionChange: <K extends keyof FormPrintOptions>(key: K, value: FormPrintOptions[K]) => void;
  error: Error | null;
}