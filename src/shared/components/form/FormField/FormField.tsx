import React from "react";
import {
  useFormContext,
  Controller,
  Control,
  FieldValues,
  ControllerRenderProps,
  ControllerFieldState,
  FieldError,
} from "react-hook-form";
import { FormFieldProps, FormFieldRenderProp } from "./types";

const isRenderProp = <TFieldValues extends FieldValues = FieldValues>(
  v: unknown
): v is FormFieldRenderProp<TFieldValues> => typeof v === "function";

/**
 * FormField: integra register (uncontrolled) e Controller (controlled)
 * - Se não houver FormProvider (methods), renderiza children normalmente.
 * - Se controller === true, usa Controller e passa field/fieldState para o render-prop.
 * - Caso contrário, usa register (uncontrolled).
 */
const FormField = <TFieldValues extends FieldValues = FieldValues>({
  name,
  children,
  controller = false,
  control,
  rules,
}: FormFieldProps<TFieldValues>) => {
  const methods = useFormContext<TFieldValues>();

  // Se não houver provider, apenas renderiza children.
  if (!methods) {
    if (isRenderProp<TFieldValues>(children)) {
      // chamamos o render-prop com argumentos indefinidos; deve retornar ReactElement
      return children({ register: undefined, field: undefined, fieldState: undefined });
    }
    return <>{children}</>;
  }

  // CONTROLLER MODE (para componentes controlados)
  if (controller) {
    return (
      <Controller
        // `name` dinâmico: cast localizado para contornar limitações de tipagem do RHF
        name={name as any}
        control={(control ?? (methods.control as Control<TFieldValues>)) as Control<TFieldValues>}
        rules={rules as any}
        render={({
          field,
          fieldState,
        }: {
          field: ControllerRenderProps<TFieldValues, any>;
          fieldState: ControllerFieldState;
        }) => {
          if (isRenderProp<TFieldValues>(children)) {
            // render-prop deve retornar ReactElement (não null)
            return children({ field, fieldState });
          }
          // children é um ReactElement (ex.: componente customizado que aceita props)
          return (children as React.ReactElement) ?? <></>;
        }}
      />
    );
  }

  // REGISTER (uncontrolled) MODE
  if (isRenderProp<TFieldValues>(children)) {
    const reg = methods.register(name as any);

    // Extrai erro bruto (pode ser complex / nested)
    const rawError: FieldError | undefined = (methods.formState.errors as any)[name as any];

    // Mapeia para ControllerFieldState completo (preenchendo isValidating)
    const mappedFieldState: ControllerFieldState = rawError
      ? {
          invalid: true,
          isTouched: false,
          isDirty: false,
          isValidating: false,
          error: rawError as FieldError,
        }
      : {
          invalid: false,
          isTouched: false,
          isDirty: false,
          isValidating: false,
          error: undefined,
        };

    return children({ register: reg, fieldState: mappedFieldState });
  }

  // Caso children seja um elemento (<input />), clonamos e espalhamos register props
  if (React.isValidElement(children)) {
    const reg = methods.register(name as any);
    return React.cloneElement(children, { ...reg });
  }

  return <>{children}</>;
};

export default FormField;