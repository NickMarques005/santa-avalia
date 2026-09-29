import React from "react";

// Só cobre criação em lote de disciplinas novas — editar 1 disciplina já
// existente é o EditEventDisciplineDetailContext (painel próprio,
// EditCurrentEventDisciplineSidebarPanel).
export interface EditEventCreateDisciplineContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

export interface EditEventCreateDisciplineProviderProps {
  children: React.ReactNode;
}
