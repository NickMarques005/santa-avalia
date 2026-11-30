import type { EventGeneralTasks } from "@/features/events/types/event.general.types";
import type { AsyncSectionState } from "../../types/asyncSection.types";

export interface EventTasksSectionProps {
  eventId: string;
  // Resumo de tarefas de GET /events/:id/general (contadores + as mais urgentes); ausente
  // enquanto carrega ou em erro (ver `loadState`)
  tasks?: EventGeneralTasks;
  loadState?: AsyncSectionState;
}
