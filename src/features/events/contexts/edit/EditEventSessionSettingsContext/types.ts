import React from "react";

// Só abre/fecha — o painel lê sessionMode direto de useCurrentEditEvent(),
// não precisa de nenhum dado extra no open() (diferente de
// EditFormAssignmentContext, que precisa saber QUAL assignment).
export interface EditEventSessionSettingsContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

export interface EditEventSessionSettingsProviderProps {
  children: React.ReactNode;
}
