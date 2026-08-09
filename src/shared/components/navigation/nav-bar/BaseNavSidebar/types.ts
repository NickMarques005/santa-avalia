import { IconType } from "react-icons";

/** Estilo visual dos itens de navegação ativos */
export type BaseNavSidebarVariant = "subtle" | "filled";

/**
 * Scheme do background da sidebar.
 */
export type BaseNavSidebarScheme = "neutral" | "none";
export interface BaseNavSidebarChildItem {
  label: string;
  path: string;
}
export interface BaseNavSidebarItem {
  label?: string;
  path: string;
  icon?: IconType;
  children?: BaseNavSidebarChildItem[];
}
export interface BaseNavSidebarSection {
  title?: string;
  items: BaseNavSidebarItem[];
}
export interface BaseNavSidebarProps {
  sections: BaseNavSidebarSection[];
  variant?: BaseNavSidebarVariant;
  scheme?: BaseNavSidebarScheme;
  collapsible?: boolean;
  className?: string;
}
export interface NavSidebarChildItemProps {
  item: BaseNavSidebarChildItem;
  variant: NonNullable<BaseNavSidebarProps["variant"]>;
}
export interface NavSidebarParentItemProps {
  item: BaseNavSidebarItem;
  variant: NonNullable<BaseNavSidebarProps["variant"]>;
  collapsible: boolean;
}