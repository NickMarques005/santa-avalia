import React from "react";

export type ContentContainerMaxWidth = "xs" | "sm" | "md" | "lg";

export interface ContentContainerProps {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  maxWidth?: ContentContainerMaxWidth;
  card?: boolean;
  noPadding?: boolean;
}