import type { EventStatus } from "@/shared/types/event/event.structure.types";

export interface JourneyProgressProps {
  // null = sem dado ainda (carregando/erro)
  progress: number | null;
  completedTasks: number;
  totalTasks: number;
  pendingTaskLabels: string[];
  status?: EventStatus | null;
  updatedAt?: string | null;
}
