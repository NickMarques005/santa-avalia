import { CSSProperties, ReactNode } from "react";
import { IconType } from "react-icons";

export interface PageSectionCardProps {
  children: ReactNode;
  title?: string;
  description?: string;
  // Ícone no wrapper à esquerda do título
  icon?: IconType;
  iconSize?: number;
  // Se false, omite o wrapper quadrado e renderiza o ícone inline
  showIconWrapper?: boolean;
  // Conteúdo no lado direito do header (botão "Ver todos", etc.)
  headerRight?: ReactNode;
  // Divider entre header e conteúdo
  hasDivider?: boolean;
  className?: string;
  contentClassName?: string;
  headerClassName?: string;
  style?: CSSProperties;
  // Passa padding customizado para o card
  padding?: string;
}