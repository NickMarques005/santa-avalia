import { validateField, validateForm, validateRefinesForField } from "@/shared/constants/validations/validateField";
import { useState } from "react";
import { ZodObject, ZodRawShape, ZodTypeAny, ZodEffects } from "zod";

type Schema<T extends ZodRawShape> =
  | ZodObject<T, any, ZodTypeAny>
  | ZodEffects<ZodObject<T, any, ZodTypeAny>>;

export const useFormValidation = <T extends ZodRawShape>(config: {
  schema: Schema<T>;
  initialValues: Record<keyof T, any>;
}) => {
  const { schema, initialValues } = config;

  const [values, setValues] = useState<Record<keyof T, any>>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});

  // Verifica mudanças entre os campos do form
  const hasChanges = Object.keys(values).some(
    (key) => values[key as keyof T] !== initialValues[key as keyof T]
  );

  // Lida com mudanças feitas pelo usuário
  const handleChange = (field: keyof T) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    const updatedValues = {
      ...values,
      [field]: value,
    };

    setValues(updatedValues);

    const fieldError = validateField(schema, field as string, updatedValues);
    const refineError = validateRefinesForField(schema, field as string, updatedValues);

    setErrors((prev) => ({
      ...prev,
      [field]: fieldError || refineError,
    }));
  };

  // Faz a validação de todos os campos do form
  const validateAll = (): boolean => {
    const validationErrors = validateForm(schema, values);

    setErrors(validationErrors as Partial<Record<keyof T, string>>);
    return Object.keys(validationErrors).length === 0;
  };

  // Limpa o form por completo
  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
  };

  const clearValues = () => {
    const cleared = Object.keys(initialValues).reduce((acc, key) => {
      acc[key as keyof T] = "";
      return acc;
    }, {} as Record<keyof T, any>);

    setValues(cleared);
  };

  return {
    values,
    errors,
    handleChange,
    validateAll,
    resetForm,
    hasChanges,
    setValues, // útil para pré-popular ou limpar
    clearValues
  };
};
