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
}