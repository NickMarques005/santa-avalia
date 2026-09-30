import React from "react";
import { LinkProps } from "react-router-dom";

interface BaseCardCommon {
  children: React.ReactNode;
  id?: string;
  className?: string;
  /** Classe do container interno dos filhos (ex.: para layout flex que precisa preencher a altura). */
  bodyClassName?: string;
  ariaLabel?: string;
  selected?: boolean;
  disabled?: boolean;
  selectable?: boolean;
}

interface BaseCardAsButton extends BaseCardCommon {
  as: "button";
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  to?: never;
}

interface BaseCardAsLink extends BaseCardCommon {
  as: "link";
  to: string;
  onClick?: never;
  linkProps?: Omit<LinkProps, "to">;
}

export type BaseCardProps = BaseCardAsButton | BaseCardAsLink;
