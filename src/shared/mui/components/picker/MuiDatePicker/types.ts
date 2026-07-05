import { SxProps, Theme } from "@mui/material";
import { Control, FieldPath, FieldValues } from "react-hook-form";

export interface MuiDatePickerProps<
  TFieldValues extends FieldValues = FieldValues,
> {
  name: FieldPath<TFieldValues>;
  control: Control<TFieldValues>;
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
}
