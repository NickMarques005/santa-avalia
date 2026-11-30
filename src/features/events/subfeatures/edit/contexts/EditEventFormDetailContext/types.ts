import React from "react";
import { EditFormItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";

export interface EditEventFormDetailContextValue {
  isOpen: boolean;
  form: EditFormItem | null;
  open: (form: EditFormItem) => void;
  close: () => void;
  // chamado pelo RetractableSidebar (mode push/overlay) quando a animação de
  // saída termina — só aí `form` é zerado, pra não sumir o conteúdo do
  // painel no meio do slide-out.
  onExited: () => void;
}

export interface EditEventFormDetailProviderProps {
  children: React.ReactNode;
}
