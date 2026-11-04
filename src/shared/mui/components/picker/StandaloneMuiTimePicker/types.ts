import { SxProps, Theme } from "@mui/material";

export interface StandaloneMuiTimePickerProps {
  value: string | undefined | null;
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  minutesStep?: number;
  textFieldSx?: SxProps<Theme>;
  className?: string;
}