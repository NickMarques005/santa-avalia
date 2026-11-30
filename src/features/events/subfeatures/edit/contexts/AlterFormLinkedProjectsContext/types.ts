import React from "react";
import { EditFormItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";

// Guarda o form alvo pra abrir o FloatingPanel de "Alterar Vinculações" a
// partir do botão no header de FormLinkedProjectSection.
export interface AlterFormLinkedProjectsContextValue {
  isOpen: boolean;
  form: EditFormItem | null;
  open: (form: EditFormItem) => void;
  close: () => void;
}

export interface AlterFormLinkedProjectsProviderProps {
  children: React.ReactNode;
}
