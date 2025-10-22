import {
  Control,
  FieldValues,
  FieldPath,
  RegisterOptions,
  ControllerRenderProps,
  ControllerFieldState,
} from "react-hook-form";
import React from "react";

/**
 * Render prop que recebe:
 * - register: o retorno de methods.register (útil para inputs nativos)
 * - field: props do Controller (onChange, value, ref, name)
 * - fieldState: estado do campo vindo do Controller
 */
export type FormFieldRenderProp<TFieldValues extends FieldValues = FieldValues> = (args: {
  register?: ReturnType<import("react-hook-form").UseFormReturn<TFieldValues>["register"]>;
  field?: ControllerRenderProps<TFieldValues, FieldPath<TFieldValues>>;
  fieldState?: ControllerFieldState;
}) => React.ReactElement;

export interface FormFieldProps<TFieldValues extends FieldValues = FieldValues> {
  name: FieldPath<TFieldValues>;
  children?: React.ReactElement | FormFieldRenderProp<TFieldValues>;
  control?: Control<TFieldValues>;
  controller?: boolean;
  rules?: RegisterOptions<TFieldValues, FieldPath<TFieldValues>>;
}