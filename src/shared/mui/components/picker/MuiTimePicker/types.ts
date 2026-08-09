import { SxProps, Theme } from "@mui/material";
import { Control, FieldPath, FieldValues } from "react-hook-form";

interface MuiTimePickerBaseProps {
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  minutesStep?: number;
  textFieldSx?: SxProps<Theme>;
  className?: string;
}

// Modo controlado por RHF. Uso recomendado apenas fora de useFieldArray
// com campos condicionais.
interface MuiTimePickerControlledProps<
  TFieldValues extends FieldValues = FieldValues,
> extends MuiTimePickerBaseProps {
  controlled: true;
  name: FieldPath<TFieldValues>;
  control: Control<TFieldValues>;
  value?: never;
  onChange?: never;
}

// Modo standalone (default) — value/onChange manuais.
interface MuiTimePickerUncontrolledProps extends MuiTimePickerBaseProps {
  controlled?: false;
  name?: string;
  control?: never;
  value?: string | null;
  onChange?: (value: string) => void;
}

export type MuiTimePickerProps<TFieldValues extends FieldValues = FieldValues> =
  | MuiTimePickerControlledProps<TFieldValues>
  | MuiTimePickerUncontrolledProps;