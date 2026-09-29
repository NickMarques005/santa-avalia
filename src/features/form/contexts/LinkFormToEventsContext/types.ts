import React from "react";

// Painel "Vincular a Evento(s)" — multi-seleção de eventos aos quais um
// formulário individual (já existente) do usuário pode ser anexado. Distinto
// do fluxo de criação (EditEventCreateFormContext "own" mode, que cria o
// vínculo já na hora de criar/escolher o form dentro do evento) — aqui o
// form já existe e o usuário escolhe depois a quais eventos vinculá-lo
// (RDN-3G).
export interface LinkFormToEventsContextValue {
  isOpen: boolean;
  formId: string | null;
  open: (formId: string) => void;
  close: () => void;
}

export interface LinkFormToEventsProviderProps {
  children: React.ReactNode;
}
