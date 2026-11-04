import type { EventGeneralTaskItem } from "@/features/events/types/event.general.types";

export interface TaskRowProps {
  task: EventGeneralTaskItem;
  // Destino do clique (aba Tarefas do evento)
  to: string;
}
