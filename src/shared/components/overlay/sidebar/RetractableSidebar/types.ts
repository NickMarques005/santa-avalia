import React from "react";
import { IconType } from "react-icons";
import { MotionValue } from "framer-motion";
import { FloatingPanelHeaderSize } from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import { ScreenSidePanelMode } from "@/shared/components/composition/screen/ScreenSidePanel";
import { AppBreakpoint } from "@/shared/styles/utils/breakpoints";

export interface RetractableSidebarProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  icon?: IconType;
  iconSize?: number;
  iconColor?: string;
  size?: FloatingPanelHeaderSize;
  width?: string;
  footer?: React.ReactNode;
  footerAlignment?: "left" | "right" | "center" | "between";
  ariaLabel?: string;
  className?: string;
  contentClassName?: string;
  panelClassName?: string;
  contained?: boolean;
  mode?: ScreenSidePanelMode;
  overlayBelow?: AppBreakpoint;
  topOffset?: number | MotionValue<number>;
  onExited?: () => void;
  compensateScrollbar?: boolean;
  /** Permite fechar arrastando o sidebar (drag-to-close). @default true */
  draggable?: boolean;
  children?: React.ReactNode;
}
