import type React from "react";
import { MuiTooltipProps } from "../MuiTooltip";

export interface ControlTooltipWrapperProps
  extends Omit<MuiTooltipProps, "title"> {
  // Aceita null/undefined/"" pra desligar o tooltip no callsite sem precisar
  // de um if separado em volta do wrapper (ex: título condicional).
  title: React.ReactNode;
  children: React.ReactElement;
}
