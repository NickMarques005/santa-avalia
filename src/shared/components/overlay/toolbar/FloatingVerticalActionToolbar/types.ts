import { IconType } from "react-icons";
import { ButtonScheme, ButtonVariant } from "@/shared/types/components/toggle.types";
import { ComponentFixedWrapperProps } from "@/shared/components/composition/wrapper/ComponentFixedWrapper/types";

export interface FloatingToolbarAction {
  value: string;
  label: string;
  icon: IconType;
  onClick: () => void;
  disabled?: boolean;
  // Permite montar a lista de ações condicionalmente (ex: gate de permissão)
  // sem precisar filtrar o array antes de passar pro componente.
  hidden?: boolean;
  scheme?: ButtonScheme;
}

export interface FloatingVerticalActionToolbarProps {
  actions: FloatingToolbarAction[];
  // Rótulo do botão gatilho (fechado) — também usado no aria-label.
  triggerLabel?: string;
  triggerIcon?: IconType;
  triggerScheme?: ButtonScheme;
  triggerVariant?: ButtonVariant;
  position?: ComponentFixedWrapperProps["position"];
  // Some inteiramente (nem o gatilho fica visível) quando o painel está
  // fechado E a página não tem conteúdo rolável no momento — ver
  // useHasPageScroll. Default true.
  hideWhenIdle?: boolean;
  className?: string;
}
