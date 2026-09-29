import React from "react";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import type { IconToggleButtonProps } from "@/shared/components/controls/toggle/button/IconToggleButton/types";
import ControlTooltipWrapper from "@/shared/mui/components/tooltip/ControlTooltipWrapper";

// IconToggleButton do header (ghost branco sobre o fundo escuro) com tooltip
// do MUI — o texto é o próprio ariaLabel. O `title` nativo é zerado pra não
// aparecer duas dicas empilhadas (IconToggleButton usa title ?? ariaLabel).
const HeaderIconAction: React.FC<IconToggleButtonProps> = (props) => (
  <ControlTooltipWrapper title={props.ariaLabel} placement="bottom">
    <IconToggleButton variant="ghost" scheme="white" iconSize={20} {...props} title="" />
  </ControlTooltipWrapper>
);

export default HeaderIconAction;
