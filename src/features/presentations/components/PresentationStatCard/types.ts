import type { ReactNode } from "react";
import type { IconType } from "react-icons";

export interface PresentationStatCardProps {
  icon: IconType;
  value: ReactNode;
  label: string;
  hint: string;
  action?: { label: string; icon?: IconType; onClick: () => void };
  aside?: ReactNode;
  /** Ao lado do número (ex.: ícone de aviso com popover). */
  valueAddon?: ReactNode;
}
