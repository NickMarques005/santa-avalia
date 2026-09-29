import { IconType } from "react-icons";

export interface TagBadgeProps {
  label: string;
  // Ao contrário do EventResourceStatusBadge, não existe um set fixo de
  // variantes — o ícone é livre e opcional (badge de texto puro é um caso
  // válido).
  icon?: IconType;
  className?: string;
  // Sobrepõe a cor da badge (texto/ícone/fundo) — mesmo esquema do
  // EventResourceStatusBadge (customColor + color-mix pro fundo).
  customColor?: string;
}
