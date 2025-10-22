import { ReactNode } from "react";

export type EmptyStateSize = "small" | "medium" | "large";

export interface EmptyStateFallbackProps {

  title?: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  illustrationSrc?: string;
  illustrationAlt?: string;
  size?: EmptyStateSize;
  showCircularBackground?: boolean;
  cta?: ReactNode;
  className?: string;
  centered?: boolean;
  role?: string;
  "aria-live"?: "polite" | "assertive" | "off";
}
