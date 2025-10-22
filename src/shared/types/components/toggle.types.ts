import { ReactNode } from "react";

export interface ToggleOption<T = string | number | boolean> {
  value: T;
  icon?: ReactNode;
  label?: string;
  ariaLabel?: string;
}

export type ToggleMenuItemType = "icon" | "account";

export type ToggleIconVariant = "default" | "ghost";
export type ToggleVariant = "default" | "ghost";

export interface BaseToggleMenuItem {
  key: string;
  type: ToggleMenuItemType;
}

export interface IconToggleMenuItem extends BaseToggleMenuItem {
  type: "icon";
  icon: string;
  ariaLabel: string;
  badge?: number | null;
  variant?: ToggleIconVariant;
  iconSize?: number;
  hidden?: boolean;
}

export interface AccountToggleMenuItem extends BaseToggleMenuItem {
  type: "account";
  userName?: string;
  accountImageUri?: string | null;
  useCompact?: boolean;
}

export type ToggleMenuItem = IconToggleMenuItem | AccountToggleMenuItem;

export interface ToggleState {
  isOpen: boolean;
  ref?: (el: HTMLElement | null) => void;           // callback do ref
  triggerRef?: React.RefObject<HTMLElement | null>; // ref para leitura
  toggle: () => void;
  open?: () => void;
  close?: () => void;
}

export type TogglesMap = Record<string, ToggleState | undefined>;