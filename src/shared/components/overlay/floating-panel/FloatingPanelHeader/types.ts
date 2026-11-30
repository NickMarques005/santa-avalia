import React from "react";
import { IconType } from "react-icons";
import { DefaultBadgeProps, DefaultMetaInfoProps } from "@/shared/types/ui/base.types";
import { CloseButtonVariant } from "@/shared/components/controls/toggle/button/CloseButton";

// "md" é o padrão (title/subtitle/icon em destaque). "sm" é usado em painéis
// aninhados/secundários (ex: EditDisciplinePanelSidebar dentro de um
// FloatingPanel maior) pra dar menos ênfase que o header do painel pai —
// componentes que compõem um header hierarquicamente devem repassar esse
// mesmo size adiante. "xs" é o compacto (popups/avisos curtos): encolhe
// também padding, ícone e botão de fechar.
export type FloatingPanelHeaderSize = "xs" | "sm" | "md";

export interface FloatingPanelHeaderProps {
  title: string;
  // id do <h2> do título, para o aria-labelledby do painel (ver BaseFloatingPanel).
  titleId?: string;
  subtitle?: string;
  onClose: () => void;
  hasUnsavedChanges?: boolean;
  metaInfo?: DefaultMetaInfoProps;
  badge?: DefaultBadgeProps;
  className?: string;
  actionsDisabled?: boolean;
  // substitui o botão de fechar padrão (IconToggleButton com LuX) por um
  // elemento customizado — o onClose informado continua sendo o do painel,
  // fica a cargo de quem renderiza o closeComponent chamá-lo.
  closeComponent?: React.ReactNode;
  // ícone ao lado do título — mesmo padrão usado nos headers customizados de
  // EventInfoEditFloatingPanel (LuPencilLine) e CreateEventFloatingPanel (HiOutlineSparkles).
  icon?: IconType;
  iconSize?: number;
  iconColor?: string;
  closeButtonVariant?: CloseButtonVariant;
  size?: FloatingPanelHeaderSize;
}