import React from "react";
import { FormProvider, UseFormReturn, FieldValues } from "react-hook-form";
import clsx from "clsx";
import { BaseFormProps } from "./types";
import styles from "./BaseForm.module.scss";

const BaseForm = <TFormValues extends FieldValues = FieldValues>({
    methods,
    onSubmit,
    children,
    fill,
    className,
    ...rest
}: BaseFormProps<TFormValues>) => {
    const formProps = { ...rest, className: clsx(fill && styles.fill, className) || undefined };
    const handleSubmit = methods
        ? methods.handleSubmit(async (values: TFormValues) => {
            if (onSubmit) await onSubmit(values);
        })
        : (e: React.FormEvent) => {
            e.preventDefault();
            if (onSubmit) onSubmit({} as TFormValues);
        };

    if (methods) {
        return (
            <FormProvider {...(methods as unknown as UseFormReturn<FieldValues>)}>
                <form {...formProps} onSubmit={handleSubmit}>
                    {children}
                </form>
            </FormProvider>
        );
    }

    return (
        <form {...formProps} onSubmit={handleSubmit}>
            {children}
        </form>
    );
};

export default BaseForm;