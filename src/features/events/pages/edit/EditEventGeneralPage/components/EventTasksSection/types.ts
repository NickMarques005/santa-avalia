// components/EventTasksSection/types.ts

import type { AppTask } from "@/features/tasks/types/task.types";

export interface EventTasksSectionProps {
  tasks: AppTask[];
  totalTasksCount?: number;
  onViewAllTasks?: () => void;
  maxItems?: number;
}
