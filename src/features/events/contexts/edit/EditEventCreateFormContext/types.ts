import React from "react";

export type CreateEventFormInitialMode = "blank" | "template" | "own";

// Só cobre criação de form novo (em branco ou a partir de template, ambos no
// mesmo painel via tabs) — editar 1 form já existente é o
// EditEventFormDetailContext (painel próprio, EditCurrentEventFormSidebarPanel).
export interface EditEventCreateFormContextValue {
  isOpen: boolean;
  // aba inicial do painel — permite que o dropdown "Novo formulário" (Em
  // branco / A partir de um template) já abra na aba certa.
  initialMode: CreateEventFormInitialMode;
  open: (mode?: CreateEventFormInitialMode) => void;
  close: () => void;
}

export interface EditEventCreateFormProviderProps {
  children: React.ReactNode;
}
