import { FormPrintOptions, PrintableForm as PrintableFormType } from "@/shared/types/features/form/form-print.types";

export interface PrintableFormProps {
  form: PrintableFormType;
  options: FormPrintOptions;
}