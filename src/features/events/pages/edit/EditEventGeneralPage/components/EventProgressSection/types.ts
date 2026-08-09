import type { EventMainTaskKey } from "@/features/events/types/event-task.types";

export interface EventProgressSectionProps {
  taskStatuses: Partial<Record<EventMainTaskKey, boolean>>;
}