import { AppTask } from "@/shared/types/features/task/task.types";

export interface EventProgressSectionProps {
  tasks: AppTask[];
  onViewAllTasks?: () => void;
}