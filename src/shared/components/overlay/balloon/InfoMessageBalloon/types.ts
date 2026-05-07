import { Placement } from "@floating-ui/react";
import { ReactNode } from "react";
import { IconType } from "react-icons";

export interface InfoMessageBalloonProps {
  message: string;
  icon?: IconType;
  iconSize?: number;
  buttonSize?: number;
  placement?: Placement;
  offsetDistance?: number;
  maxWidth?: number;
  variant?: "default" | "red" | "blue" | "light" | "dark";
  ariaLabel?: string;
  className?: string;
  buttonClassName?: string;
  balloonClassName?: string;
  toggleContent?: ReactNode;
  children?: ReactNode;
}