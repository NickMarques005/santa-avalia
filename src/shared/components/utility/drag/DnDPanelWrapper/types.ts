import type React from "react";
import { IconType } from "react-icons";
import type { MotionValue } from "framer-motion";
import { DndSidePanelMotionVariant, DndSidePanelPosition } from "../DndSidePanel/types";
import {
  DnDMobilePanelCorner,
  DnDMobilePanelMotionVariant,
  DnDMobilePanelPosition,
} from "../DnDMobilePanel/types";

export interface DnDPanelWrapperProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  icon?: IconType;
  className?: string;
  children?: React.ReactNode;

  // Repassados ao DndSidePanel (>isLaptopDown).
  width?: string;
  desktopPosition?: DndSidePanelPosition;
  topOffset?: number | MotionValue<number>;
  bottomOffset?: number;
  rightOffset?: number;
  desktopMotionVariant?: DndSidePanelMotionVariant;

  // Repassados ao DnDMobilePanel (isLaptopDown).
  mobileCorner?: DnDMobilePanelCorner;
  mobilePosition?: DnDMobilePanelPosition;
  mobileHeightVh?: number;
  mobileMotionVariant?: DnDMobilePanelMotionVariant;
}
