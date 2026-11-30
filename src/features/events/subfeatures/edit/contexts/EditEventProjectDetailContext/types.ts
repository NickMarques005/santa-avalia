import React from "react";
import { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";

export interface EditEventProjectDetailContextValue {
  isOpen: boolean;
  project: EditProjectItem | null;
  open: (project: EditProjectItem) => void;
  close: () => void;
  // chamado pelo RetractableSidebar quando a animação de saída termina —
  // só aí `project` é zerado, pra não sumir o conteúdo do painel no meio
  // do slide-out.
  onExited: () => void;
}

export interface EditEventProjectDetailProviderProps {
  children: React.ReactNode;
}
