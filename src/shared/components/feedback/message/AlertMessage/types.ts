import type { ReactNode } from "react";
import { IconType } from "react-icons";

export type AlertMessageVariant = "danger" | "warning" | "info" | "success";

export interface AlertMessageProps {
  title?: string;
  // Aceita ReactNode (não só string) pra permitir uma lista curta de itens
  // dentro da descrição (ex: várias sessões agendadas), sem precisar de um
  // segundo componente só pra isso.
  description?: ReactNode;
  variant?: AlertMessageVariant;
  className?: string;
  compact?: boolean;
  hasIcon?: boolean;
  // Sobrescreve o ícone padrão do variant (ex: LuCalendar num aviso "info"
  // de agendamento, em vez do LuInfo genérico).
  icon?: IconType;
  iconSize?: number;
  // Botões/links abaixo do texto (ex.: "Tornar públicas", "Abrir configurações").
  actions?: ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
}
