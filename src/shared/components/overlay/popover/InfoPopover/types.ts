import { Placement } from "@floating-ui/react";
import { IconType } from "react-icons";
import { MouseEvent, ReactNode, RefObject } from "react";

export type InfoPopoverScheme =
  | "warning"
  | "info"
  | "success"
  | "danger"
  | "neutral";

export interface InfoPopoverProps {
  isOpen: boolean;
  onClose?: () => void;
  triggerRef: RefObject<HTMLElement | null>;
  icon?: IconType;
  scheme?: InfoPopoverScheme;
  title: string;
  // string no caso comum (1 mensagem) — ReactNode permite lista de
  // mensagens (ver HoverManyInfoIconWrap), sem duplicar o popover inteiro.
  description: ReactNode;
  placement?: Placement;
  maxWidth?: number;
  className?: string;
  // Repassados pro BasePopover (ver useHoverPopover) — mantêm o popover
  // aberto quando o mouse entra no próprio balão de conteúdo.
  onMouseEnter?: (event: MouseEvent) => void;
  onMouseLeave?: (event: MouseEvent) => void;
}
