// components/EventTasksSection/types.ts

import type { AppTask } from "@/shared/types/features/task/task.types";

export interface EventTasksSectionProps {
  tasks: AppTask[];
  totalTasksCount?: number;
  onViewAllTasks?: () => void;
  maxItems?: number;
}
