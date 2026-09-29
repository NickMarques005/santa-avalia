import type React from "react";
import { TooltipProps } from "@mui/material";

export interface MuiTooltipProps extends Omit<TooltipProps, "children"> {
  children: React.ReactElement;
  wrapperStyle?: React.CSSProperties;
}
