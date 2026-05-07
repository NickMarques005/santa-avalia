import { MouseEvent, ReactNode } from "react";

export type TextLinkVariant =
  | "default"
  | "red"
  | "muted"
  | "black"
  | "wine";

export type TextLinkSize = "xs" | "sm" | "md" | "lg";

export type TextLinkUnderline = "always" | "hover" | "none";

interface TextLinkBase {
  children: ReactNode;
  variant?: TextLinkVariant;
  size?: TextLinkSize;
  underline?: TextLinkUnderline;
  className?: string;
  disabled?: boolean;
  /** Ícone à esquerda do texto */
  iconLeft?: ReactNode;
  /** Ícone à direita do texto */
  iconRight?: ReactNode;
}

interface TextLinkWithTo extends TextLinkBase {
  to: string;
  href?: never;
  onClick?: never;
}

interface TextLinkWithHref extends TextLinkBase {
  href: string;
  to?: never;
  onClick?: never;
  target?: string;
  rel?: string;
}

interface TextLinkWithOnClick extends TextLinkBase {
  onClick: (e: MouseEvent<HTMLButtonElement>) => void;
  to?: never;
  href?: never;
}

export type TextLinkProps = TextLinkWithTo | TextLinkWithHref | TextLinkWithOnClick;