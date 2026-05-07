import { FieldValues, UseFormReturn } from "react-hook-form";

export type BaseFormProps<TFormValues extends FieldValues = FieldValues> = 
  Omit<React.FormHTMLAttributes<HTMLFormElement>, "onSubmit"> & {
    methods?: UseFormReturn<TFormValues>;
    onSubmit?: (values: TFormValues) => void | Promise<void>;
  };