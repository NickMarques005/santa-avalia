import { SxProps, Theme } from "@mui/material";

export type MuiTimePickerProps<TFormValues> = {
  name: keyof TFormValues & string;
  control: any;
  label?: string;
  minutesStep?: number;
  textFieldSx?: SxProps<Theme>;
};