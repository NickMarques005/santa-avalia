import type { ReactNode } from "react";

export interface ToggleChipProps {
  label: string;
  selected: boolean;
  onToggle: () => void;
  // Contagem exibida em uma "bolha" ao lado do rótulo
  count?: number;
  // Ícone à esquerda; quando ausente, mostra um ponto colorido (--chip-dot)
  icon?: ReactNode;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
