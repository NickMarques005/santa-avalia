import type { CSSProperties } from "react";
import type { IconType } from "react-icons";

export type AvatarCornerBadgePosition = "bottom-right" | "bottom-left" | "top-right" | "top-left";

export interface AvatarCornerBadgeProps {
  // Ícone dentro do selo. Sem ícone vira só um ponto colorido (ex.: status "pendente").
  icon?: IconType;
  // Cor de fundo do selo.
  background?: string;
  // Cor do ícone. Padrão: branco.
  color?: string;
  // Diâmetro do selo em px. Padrão: 16.
  size?: number;
  // Tamanho do ícone em px. Padrão: 60% do `size`.
  iconSize?: number;
  // Anel em volta do selo (separa do avatar). `null` = sem anel. Padrão: branco.
  ringColor?: string | null;
  // Espessura do anel em px. Padrão: 2.
  ringWidth?: number;
  // Canto do avatar onde o selo fica. Padrão: "bottom-right".
  position?: AvatarCornerBadgePosition;
  // Quanto o selo "sai" do avatar, em px (negativo = para fora). Padrão: -2.
  offset?: number;
  // Tooltip e rótulo acessível. Sem `title` o selo é decorativo (aria-hidden).
  title?: string;
  className?: string;
  style?: CSSProperties;
}
