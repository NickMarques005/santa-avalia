import { ReactNode } from "react";

export type EmptyStateSize = "compact" | "small" | "medium" | "large";
export type EmptyStateVariant = "default" | "boxed" | "minimal";
export type EmptyStateIconType = "react-icon" | "emoji" | "custom";

export interface EmptyStateFallbackProps {
  title?: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  iconType?: EmptyStateIconType;
  iconImgBackground?: string;
  illustrationSrc?: string;
  illustrationAlt?: string;
  size?: EmptyStateSize;
  variant?: EmptyStateVariant;
  showCircularBackground?: boolean;
  circularBackgroundClassName?: string;
  cta?: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  centered?: boolean;
  role?: string;
  "aria-live"?: "polite" | "assertive" | "off";
}
