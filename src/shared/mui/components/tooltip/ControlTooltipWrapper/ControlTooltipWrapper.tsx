import React from "react";
import MuiTooltip from "../MuiTooltip";
import { ControlTooltipWrapperProps } from "./types";

// Preset de MuiTooltip pra controles pontuais (botões icon-only, toggles) —
// centraliza placement/arrow/delays padrão em vez de repeti-los em cada
// callsite; qualquer prop do MuiTooltip continua sobrescrevível.
const ControlTooltipWrapper: React.FC<ControlTooltipWrapperProps> = ({
  title,
  placement = "top",
  enterDelay = 300,
  leaveDelay = 80,
  arrow = true,
  ...rest
}) => (
  <MuiTooltip
    title={title}
    placement={placement}
    enterDelay={enterDelay}
    leaveDelay={leaveDelay}
    arrow={arrow}
    {...rest}
  />
);

export default ControlTooltipWrapper;
