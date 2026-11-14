import { SxProps, Theme } from "@mui/material";

export interface StandaloneMuiDatePickerProps {
  value: string | undefined | null;
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  disablePast?: boolean;
  clearable?: boolean;
  minDate?: string;
  maxDate?: string;
  textFieldSx?: SxProps<Theme>;
  className?: string;
  // Cor de destaque (input focado + popup) no lugar do vermelho do app — ex.: themeColor do formulário.
  accentColor?: string;
}