import { ControlSize } from "@/shared/types/ui/control.types";
import { ButtonSize } from "@/shared/types/components/toggle.types";

export const CONTROL_HEIGHT: Record<ControlSize, string> = {
  xs: "36px",
  sm: "38px",
  md: "40px",
  lg: "52px",
};

export const CONTROL_ICON_SIZE: Record<ControlSize, number> = {
  xs: 16,
  sm: 18,
  md: 20,
  lg: 24,
};

export const CONTROL_CIRCLE_SIZE_VAR: string = "--component-size";

// Ícone dos leftIcon/rightIcon de Button/ButtonLink, acompanhando o size do
// botão — usado como fallback quando iconSize não é setado explicitamente.
export const BUTTON_ICON_SIZE: Record<ButtonSize, number> = {
  xs: 16,
  sm: 18,
  md: 20,
  lg: 24,
  xl: 28,
};