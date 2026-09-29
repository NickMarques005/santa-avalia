import React from "react";
import type { ManualTask } from "@/features/tasks/types/task.types";

export interface TaskDetailsContextValue {
  isOpen: boolean;
  task: ManualTask | null;
  open: (task: ManualTask) => void;
  close: () => void;
  // chamado pelo RetractableSidebar quando a animação de saída termina — só
  // aí `task` é zerado, pra não sumir o conteúdo do painel no meio do slide.
  onExited: () => void;
}

export interface TaskDetailsProviderProps {
  children: React.ReactNode;
}
