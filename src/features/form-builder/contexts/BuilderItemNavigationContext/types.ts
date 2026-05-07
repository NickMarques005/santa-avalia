import { ReactNode } from "react";

export interface BuilderItemNavigationContextValue {
  // Navegação entre itens
  goToNextItem: () => void;
  goToPreviousItem: () => void;
  goToFirstItem: () => void;
  goToLastItem: () => void;
}

export interface BuilderItemNavigationProviderProps {
  children: ReactNode;
}
