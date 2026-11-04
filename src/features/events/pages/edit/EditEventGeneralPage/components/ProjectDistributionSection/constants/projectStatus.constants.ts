import type { EventGeneralProjectStatus } from "@/features/events/types/event.general.types";

export interface ProjectStatusDisplay {
  label: string;
  color: string;
}

// Rótulo e cor de cada status da distribuição (paleta do design de referência). A ORDEM e os
// percentuais vêm do backend; aqui só se decide como cada status aparece.
export const PROJECT_STATUS_DISPLAY: Record<EventGeneralProjectStatus, ProjectStatusDisplay> = {
  completed: { label: "Avaliados", color: "#1f9d6b" },
  in_progress: { label: "Em avaliação", color: "#5b7cf6" },
  pending: { label: "Aguardando avaliação", color: "#f59e1b" },
  incomplete: { label: "Avaliação incompleta", color: "#f59e1b" },
  not_evaluated: { label: "Não avaliados", color: "#d6124a" },
  draft: { label: "Rascunho", color: "#8b6cf0" },
  unassigned: { label: "Sem avaliador", color: "#d6124a" },
};
