import { SxProps, Theme } from "@mui/material";

export interface MuiMonthYearPickerProps {
  value: Date;
  onSelect: (date: Date) => void;
  minDate?: Date;
  maxDate?: Date;
  disabled?: boolean;
  sx?: SxProps<Theme>;
}
