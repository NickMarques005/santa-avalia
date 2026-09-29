import React from "react";
import { IconType } from "react-icons";

export interface PageSectionHeaderProps {
  title: string;
  description?: string;
  // Ícone ao lado do título — aceita IconType ou ReactNode
  icon?: IconType | React.ReactNode;
  iconSize?: number;
  // Slots de conteúdo
  topContent?: React.ReactNode;
  // Lado direito do bloco título+descrição (ex: badge, status)
  titleRight?: React.ReactNode;
  // Ações no canto direito do header (botões, etc.)
  rightContent?: React.ReactNode;
  bottomContent?: React.ReactNode;
  className?: string;
  // Presença de colaboração (CollaboratorStack) — flutua ancorada no canto
  // superior direito do header inteiro (position: absolute), fora do fluxo,
  // pra aparecer/desaparecer sem empurrar título/descrição/rightContent.
  presence?: React.ReactNode;
}
