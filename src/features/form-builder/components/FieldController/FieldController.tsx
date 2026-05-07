import { Controller, FieldValues } from "react-hook-form";
import { FieldControllerProps } from "./types";

export function FieldController<
  TFieldValues extends FieldValues,
  P extends Record<string, any>,
>({
  name,
  control,
  component: Component,
  componentProps,
  rules,
  defaultValue,
}: FieldControllerProps<TFieldValues, P>) {
  return (
    <Controller
      name={name as any}
      control={control}
      defaultValue={defaultValue}
      rules={rules}
      render={({ field, fieldState }) => {
        const { value, onChange, ref, ...rest } = field;
        return (
          <Component
            id={componentProps?.id ?? name}
            value={value}
            onChange={onChange}
            error={fieldState?.error?.message}
            {...(componentProps as P)}
          />
        );
      }}
    />
  );
}
