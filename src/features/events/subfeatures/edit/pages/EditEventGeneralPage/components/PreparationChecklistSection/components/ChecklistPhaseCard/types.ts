import type { EventPhaseSummary } from "@/features/events/helpers/eventMainTask.helpers";

export interface ChecklistPhaseCardProps {
  summary: EventPhaseSummary;
  // Destino do clique no card (aba Tarefas do evento)
  to: string;
}
