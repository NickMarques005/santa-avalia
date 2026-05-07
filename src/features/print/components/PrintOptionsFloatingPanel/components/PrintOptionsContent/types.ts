import { FormPrintOptions } from "@/shared/types/features/form/form-print.types";

export interface PrintOptionsContentProps {
  options: FormPrintOptions;
  onOptionChange: (key: keyof FormPrintOptions, value: any) => void;
  error: Error | null;
}