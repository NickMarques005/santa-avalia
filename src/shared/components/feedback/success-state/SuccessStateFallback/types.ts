import { ReactNode } from "react";

export type SuccessStateSize = "small" | "medium" | "large";
export type SuccessStateVariant = "default" | "boxed" | "minimal";
export type SuccessStateIconType = "react-icon" | "emoji" | "custom";

export interface SuccessStateFallbackProps {
  title?: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  iconType?: SuccessStateIconType;
  illustrationSrc?: string;
  illustrationAlt?: string;
  size?: SuccessStateSize;
  variant?: SuccessStateVariant;
  showCircularBackground?: boolean;
  cta?: ReactNode;
  className?: string;
  centered?: boolean;
  role?: string;
  "aria-live"?: "polite" | "assertive" | "off";
}