import { Placement } from "@floating-ui/react";
import { IconType } from "react-icons";
import { ReactNode } from "react";
import { InfoPopoverScheme } from "@/shared/components/overlay/popover/InfoPopover/types";
import { ControlSize } from "@/shared/types/ui/control.types";

// Schemes "outline-white"/"glass-white" cobrem o próprio gatilho (ícone)
// sobre superfícies escuras coloridas (ex: cards de fase de EventMainTask) —
// não existem em InfoPopoverScheme pois lá o fundo é sempre branco, então o
// popover precisa de um scheme colorido próprio (ver popoverScheme).
export type HoverInfoIconWrapScheme =
  | InfoPopoverScheme
  | "outline-white"
  | "glass-white";

export interface HoverInfoIconWrapProps {
  icon: IconType;
  scheme?: HoverInfoIconWrapScheme;
  /** Scheme do InfoPopover (balão branco). Default: mesmo valor de `scheme`
   * quando compatível, ou "neutral" pros schemes "*-white". */
  popoverScheme?: InfoPopoverScheme;
  size?: ControlSize;
  title: string;
  description: ReactNode;
  placement?: Placement;
  maxWidth?: number;
  ariaLabel: string;
  className?: string;
}
