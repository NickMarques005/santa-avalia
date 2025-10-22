import { FieldValues, UseFormReturn } from "react-hook-form";

export type BaseFormProps<TFormValues extends FieldValues = FieldValues> = React.FormHTMLAttributes<HTMLFormElement> & {
    methods?: UseFormReturn<TFormValues>;
    onSubmit?: (values: TFormValues) => void;
};