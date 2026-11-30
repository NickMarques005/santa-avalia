import type { EventGeneralTaskItem } from "@/features/events/types/event.general.types";

export interface TaskRowProgressProps {
  // 0-100, ou null quando a tarefa não tem checklist
  progress: number | null;
  status: EventGeneralTaskItem["status"];
}
