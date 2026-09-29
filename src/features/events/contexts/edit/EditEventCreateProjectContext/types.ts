import React from "react";

// Só cobre criação de projeto novo — sem tabs (projeto não tem "a partir
// de template"). Editar 1 projeto já existente é o
// EditEventProjectDetailContext (painel próprio, EditCurrentEventProjectSidebarPanel).
export interface EditEventCreateProjectContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

export interface EditEventCreateProjectProviderProps {
  children: React.ReactNode;
}
