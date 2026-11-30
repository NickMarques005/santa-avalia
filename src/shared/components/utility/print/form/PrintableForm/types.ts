import { FormPrintOptions, PrintableForm as PrintableFormType } from "@/shared/types/form/form-print.types";

export interface PrintableFormProps {
  form: PrintableFormType;
  options: FormPrintOptions;
}