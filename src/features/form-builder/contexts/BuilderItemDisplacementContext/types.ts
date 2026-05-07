import { ReactNode } from "react";

export interface BuilderItemDisplacementContextValue {
  // Mover item selecionado no formulário (seção ou conteúdo)
  moveItemUp: () => void;
  moveItemDown: () => void;

  // Mover opções dentro de questions (múltipla escolha, checkboxes, etc)
  moveOptionUp: () => void;
  moveOptionDown: () => void;

  // Estados de disponibilidade
  canMoveItemUp: boolean;
  canMoveItemDown: boolean;
  canMoveOptionUp: boolean;
  canMoveOptionDown: boolean;
}

export interface BuilderItemDisplacementProviderProps {
  children: ReactNode;
}