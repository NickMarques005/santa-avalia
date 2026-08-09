import { SxProps, Theme } from "@mui/material";
import { Control, FieldPath, FieldValues } from "react-hook-form";

interface MuiDatePickerBaseProps {
  label?: string;
  placeholder?: string;
  disablePast?: boolean;
  minDate?: string;
  maxDate?: string;
  disabled?: boolean;
  showTitle?: boolean;
  title?: string;
  titleColor?: "default" | "light" | "dark" | "custom";
  theme?:
    | "default"
    | "settings"
    | "form"
    | "light"
    | "ocean"
    | "dark-default"
    | "dark-admin"
    | string;
  variant?: "default" | "flat" | string;
  maxWidth?: string;
  errorMessage?: string;
  showErrorBalloon?: boolean;
  errorMessageColor?: "light" | "default" | string;
  errorMessagePosition?: "right" | "left";
  sx?: SxProps<Theme>;
  className?: string;
}

// Modo controlado por RHF — passa control + name, Controller é aplicado
// internamente. Uso recomendado apenas fora de useFieldArray com campos
// condicionais (formulários simples, campo único e estável).
interface MuiDatePickerControlledProps<
  TFieldValues extends FieldValues = FieldValues,
> extends MuiDatePickerBaseProps {
  controlled: true;
  name: FieldPath<TFieldValues>;
  control: Control<TFieldValues>;
  value?: never;
  onChange?: never;
}

// Modo standalone (default) — value/onChange manuais. Recomendado para
// itens de useFieldArray ou qualquer estrutura com renderização condicional,
// onde Controller embutido causa dessincronia entre fields e valor real.
interface MuiDatePickerUncontrolledProps extends MuiDatePickerBaseProps {
  controlled?: false;
  name?: string;
  control?: never;
  value?: string | null;
  onChange?: (value: string) => void;
}

export type MuiDatePickerProps<TFieldValues extends FieldValues = FieldValues> =
  | MuiDatePickerControlledProps<TFieldValues>
  | MuiDatePickerUncontrolledProps;