import { IconType } from "react-icons";
import { ButtonScheme, ButtonVariant } from "@/shared/types/components/toggle.types";

export interface CollapsibleActionItem<T extends string = string> {
  value: T;
  label: string;
  icon?: IconType;
  onClick?: () => void;
  scheme?: ButtonScheme;
  variant?: ButtonVariant;
  disabled?: boolean;
  hidden?: boolean;
  // Título exibido via ControlTooltipWrapper (modo botão) e como description
  // do item no ActionDropdown (modo colapsado) — normalmente a razão de um
  // disabled, ou uma explicação curta da ação pra ícone-apenas.
  tooltip?: string;
}

export interface CollapsibleActionGroupProps<T extends string = string> {
  actions: CollapsibleActionItem<T>[];
  leading?: React.ReactNode;
  className?: string;
  dropdownAriaLabel?: string;
  actionButtonVariant?: ButtonVariant;
  actionButtonScheme?: ButtonScheme;
}
