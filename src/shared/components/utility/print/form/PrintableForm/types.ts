import { FormPrintOptions, PrintableForm as PrintableFormType } from "@/features/form/types/form-print.types";

export interface PrintableFormProps {
  form: PrintableFormType;
  options: FormPrintOptions;
}