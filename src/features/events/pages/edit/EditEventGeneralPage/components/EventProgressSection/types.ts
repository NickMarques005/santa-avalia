import type { EventMainTaskKey } from "@/shared/types/features/event/event-task.types";

export interface EventProgressSectionProps {
  taskStatuses: Partial<Record<EventMainTaskKey, boolean>>;
}