import React from "react";

export type CustomWrapperVariant =
  | "elevated"
  | "outlined"
  | "filled"
  | "ghost"
  | "flat";


export interface CustomWrapperProps {
  children: React.ReactNode;
  variant?: CustomWrapperVariant;
  padding?: string;
  /** Espaço entre os filhos (ex.: várias ContentSection). Sem gap por padrão. */
  gap?: string;
  className?: string;
  hoverable?: boolean;
  clickable?: boolean;
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
  id?: string;
  role?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  style?: React.CSSProperties;
  fullHeight?: boolean;
  "data-testid"?: string;
}