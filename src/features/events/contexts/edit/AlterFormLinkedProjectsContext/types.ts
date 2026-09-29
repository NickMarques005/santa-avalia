import React from "react";
import { EditFormItem } from "@/features/events/types/edit/resource/resource-overview.types";

// Painel STUB — Projetos/FormAssignment são Fase C. Só guarda o form alvo
// pra abrir o FloatingPanel de "Alterar Vinculações" a partir do botão no
// header de FormLinkedProjectSection; o submit não muta nada de verdade
// ainda (ver AlterFormLinkedProjectsFloatingPanel).
export interface AlterFormLinkedProjectsContextValue {
  isOpen: boolean;
  form: EditFormItem | null;
  open: (form: EditFormItem) => void;
  close: () => void;
}

export interface AlterFormLinkedProjectsProviderProps {
  children: React.ReactNode;
}
