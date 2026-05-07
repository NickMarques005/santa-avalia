import { AppTask } from "@/shared/types/features/task/task.types";

export interface EventTasksSectionProps {
  tasks: AppTask[];
  onViewAllTasks?: () => void;
  maxItems?: number;
}