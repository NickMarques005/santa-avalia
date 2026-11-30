import type { BaseLinkProps } from "@/shared/components/controls/toggle/link/BaseLink/types";

type Variant = BaseLinkProps["variant"];

/**
 * Estrutura base de link de navegação
 */
interface BaseNavigationLink {
  key?: string | number;
  label: string;
  ariaLabel?: string;
  variant?: Variant;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => void;
  to?: string; // rota interna
}

/**
 * Link normal (ancora ou callback de navegação)
 */
interface StandardNavigationLink extends BaseNavigationLink {
  isToggle?: false;
  navigateTo?: () => void;
  href?: string; // link externo
  toggleVariant?: never; // evita confusão
}

/**
 * Link de toggle (switch, radio, etc)
 */
interface ToggleNavigationLink extends BaseNavigationLink {
  isToggle: true;
  toggleVariant: string;
  navigateTo?: never;
  href?: never;
  to?: never; // toggle não navega
}

export type NavigationLinkStructure =
  | StandardNavigationLink
  | ToggleNavigationLink;