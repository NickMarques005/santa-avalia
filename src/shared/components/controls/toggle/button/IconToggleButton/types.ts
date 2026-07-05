import { CSSProperties, MouseEvent } from "react";
import { ButtonVariant, ButtonScheme } from "@/shared/types/components/toggle.types";
import { IconType } from "react-icons";
export type IconToggleButtonSize = "xxs" | "xs" | "sm" | "md" | "lg" | "xl" | "xxl";
export type IconToggleButtonRadius = "square" | "rounded" | "pill" | "circle";

export interface IconToggleButtonProps {
  // Nome do ícone passado ao BaseIcon
  icon: IconType;
  // Tamanho do ícone em px
  iconSize?: number;
  // Obrigatório para acessibilidade
  ariaLabel: string;
  // Estado ativo/pressionado
  active?: boolean;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  // Tooltip nativo — usa ariaLabel se omitido
  title?: string;
  variant?: ButtonVariant;
  scheme?: ButtonScheme;
  size?: IconToggleButtonSize;
  radius?: IconToggleButtonRadius;
  style?: CSSProperties;
  disabled?: boolean;
  isLoading?: boolean;
  spinOnLoading?: boolean;
}