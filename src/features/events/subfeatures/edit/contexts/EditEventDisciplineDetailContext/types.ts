import React from "react";
import { EditDisciplineItem } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";

export interface EditEventDisciplineDetailContextValue {
  isOpen: boolean;
  discipline: EditDisciplineItem | null;
  open: (discipline: EditDisciplineItem) => void;
  close: () => void;
  // chamado pelo RetractableSidebar (mode push/overlay) quando a animação de
  // saída termina — só aí `discipline` é zerado, pra não sumir o conteúdo do
  // painel no meio do slide-out.
  onExited: () => void;
}

export interface EditEventDisciplineDetailProviderProps {
  children: React.ReactNode;
}
