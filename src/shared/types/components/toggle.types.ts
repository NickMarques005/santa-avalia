import { CSSProperties, MouseEvent, ReactNode } from "react";
import { IconType } from "react-icons";
import { DefaultRadius } from "../ui/radius.types";
export interface ToggleOption<T = string | number | boolean> {
  value: T;
  icon?: IconType;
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
  icon?: IconType;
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
  ref?: (el: HTMLElement | null) => void; // callback do ref
  triggerRef?: React.RefObject<HTMLElement | null>; // ref para leitura
  toggle: () => void;
  open?: () => void;
  close?: () => void;
}
export type TogglesMap = Record<string, ToggleState | undefined>;

/**
 * Define a aparência da forma do botão.
 * `caustics` (fundo "oceano com caustics" animado, o mesmo do SidebarIconWrapper) só tem estilo em
 * `scheme="action"` — em outro scheme o botão fica sem fundo.
 */
export type ButtonVariant = "filled" | "outline" | "ghost" | "glass" | "block" | "caustics";

/**
 * Define a família de cor.
 * - primary  - vermelho (ações principais da plataforma)
 * - neutral  - cinza/preto (ações secundárias, cancelar, etc.)
 * - white    - branco, para uso sobre fundos escuros
 * - action   - gradiente rosa-roxo (CTAs de destaque)
 * - admin    - gradiente azul (área administrativa)
 * - danger   - vermelho intenso (ações destrutivas irreversíveis)
 * - success  - verde (ações de confirmação/conclusão)
 * - warning  - âmbar/laranja (ações que exigem atenção, mas não são destrutivas)
 * - google   - roxo Google Forms, com toques de vermelho em certas variantes
 */
export type ButtonScheme =
  | "primary"
  | "neutral"
  | "white"
  | "action"
  | "admin"
  | "danger"
  | "success"
  | "warning"
  | "google";

export type ButtonSize = "xs" | "sm" | "md" | "lg" | "xl";

/** Combinações válidas de scheme × variant */
export type ButtonVariantCombo = {
  variant?: ButtonVariant;
  scheme?: ButtonScheme;
};
interface ButtonSharedProps extends ButtonVariantCombo {
  /** Conteúdo do botão */
  children?: ReactNode;
  /** Ícone antes do texto */
  leftIcon?: IconType;
  /** Ícone depois do texto */
  rightIcon?: IconType;
  /**
   * Quando true, exibe apenas o ícone (leftIcon ou rightIcon).
   * Requer que ao menos um ícone seja passado.
   */
  iconOnly?: boolean;
  /**
   * Tamanho fixo do ícone (px). Quando omitido, o ícone acompanha `size`
   * do botão automaticamente (ver BUTTON_ICON_SIZE).
   */
  iconSize?: number;
  /** Tamanho do botão */
  size?: ButtonSize;
  /** Raio das bordas */
  radius?: DefaultRadius;
  /** Largura personalizada via CSS string ou número (px) */
  width?: string | number;
  height?: string | number;
  /** Estilos inline adicionais */
  style?: CSSProperties;
  /** Classes adicionais */
  className?: string;
  /** Aria-label — obrigatório quando iconOnly=true */
  "aria-label"?: string;
}
export interface ButtonProps extends ButtonSharedProps {
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  /** Dica nativa ao passar o mouse (repassada ao <button>). */
  title?: string;
  /** Exibe estado de carregamento — desabilita o botão e esconde o conteúdo */
  loading?: boolean;
  /**
   * Texto exibido no lugar do conteúdo durante loading.
   * Só aparece quando `showLoadingText` é true E este texto é definido —
   * caso contrário exibe o spinner padrão (BaseLoader).
   */
  loadingText?: string;
  /**
   * Escolhe o que mostrar durante loading: texto (`loadingText`) ou o
   * spinner (BaseLoader). Default true (mantém o comportamento histórico:
   * `loadingText` definido já mostrava o texto).
   */
  showLoadingText?: boolean;
}
interface ButtonLinkBase extends ButtonSharedProps {
  /** Abre o link em nova aba */
  external?: boolean;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
}

/** Navegação interna via react-router-dom */
interface ButtonLinkInternal extends ButtonLinkBase {
  to: string;
  href?: never;
}

/** Link externo via <a> */
interface ButtonLinkExternal extends ButtonLinkBase {
  href: string;
  to?: never;
}
export type ButtonLinkProps = ButtonLinkInternal | ButtonLinkExternal;
export type TextLinkVariant = "default" | "red" | "muted" | "black" | "wine";
export type TextLinkUnderline = "always" | "hover" | "none";
interface TextLinkShared {
  children: ReactNode;
  variant?: TextLinkVariant;
  size?: "xs" | "sm" | "md" | "lg";
  underline?: TextLinkUnderline;
  disabled?: boolean;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  className?: string;
}
interface TextLinkInternalProps extends TextLinkShared {
  to: string;
  href?: never;
  onClick?: never;
}
interface TextLinkExternalProps extends TextLinkShared {
  href: string;
  to?: never;
  onClick?: never;
  target?: string;
  rel?: string;
}
interface TextLinkButtonProps extends TextLinkShared {
  onClick: (e: MouseEvent<HTMLButtonElement>) => void;
  to?: never;
  href?: never;
}
export type TextLinkProps =
  | TextLinkInternalProps
  | TextLinkExternalProps
  | TextLinkButtonProps;

/**
 * Variantes semânticas para componentes de status/feedback.
 * Não usado por Button/ButtonLink — esses usam ButtonVariant + ButtonScheme.
 */
export type DefaultStatusVariant =
  | "default"
  | "info"
  | "warning"
  | "danger"
  | "success";
export type DefaultBadgeVariant = DefaultStatusVariant;
export type DefaultMetaInfoVariant = DefaultStatusVariant;
