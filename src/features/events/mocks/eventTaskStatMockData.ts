import type { EventMainTaskKey } from "@/features/events/types/event-task.types";

export const mockEventMainTaskStatuses: Partial<Record<EventMainTaskKey, boolean>> = {
  basic_info: true,
  members: true,
  resources: true,
  forms: true,
  evaluations: false,
  published: false,
  responses: false,
  closed: false,
  report: false,
};