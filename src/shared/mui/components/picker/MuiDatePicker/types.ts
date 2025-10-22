import { SxProps, TextFieldProps, Theme } from "@mui/material";

export type MuiDatePickerProps<TFormValues> = {
  name: keyof TFormValues & string;
  control: any;
  label?: string;
  disablePast?: boolean;
  minDate?: string;
  textFieldSx?: SxProps<Theme>;
  slotProps?: {
    textField?: TextFieldProps;
  };
};