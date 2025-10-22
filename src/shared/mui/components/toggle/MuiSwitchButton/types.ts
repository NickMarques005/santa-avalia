import { SwitchProps } from "@mui/material";

export interface MuiSwitchButtonProps extends SwitchProps {
  label?: string;
  labelPlacement?: "start" | "end"; // posição do label
}