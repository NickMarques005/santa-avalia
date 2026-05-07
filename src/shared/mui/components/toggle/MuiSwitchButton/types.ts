import { SwitchProps } from "@mui/material";

export interface MuiSwitchButtonProps extends Omit<SwitchProps, 'size'> {
  label?: string;
  labelPlacement?: "start" | "end";
  size?: "small" | "medium" | "large";
  activeGradient?: string;
  inactiveTrackColor?: string;
  wrapperClassName?: string;
  labelClassName?: string;
}