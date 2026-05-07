import { ReactNode } from "react";

export type EmptyStateSize = "small" | "medium" | "large";
export type EmptyStateVariant = "default" | "boxed" | "minimal";
export type EmptyStateIconType = "react-icon" | "emoji" | "custom";

export interface EmptyStateFallbackProps {
  title?: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  iconType?: EmptyStateIconType;
  illustrationSrc?: string;
  illustrationAlt?: string;
  size?: EmptyStateSize;
  variant?: EmptyStateVariant;
  showCircularBackground?: boolean;
  circularBackgroundClassName?: string;
  cta?: ReactNode;
  className?: string;
  centered?: boolean;
  role?: string;
  "aria-live"?: "polite" | "assertive" | "off";
}