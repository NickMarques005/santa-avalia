import { AppTask } from "@/shared/types/features/task/task.types";

export interface PendingTaskCardProps {
  task: AppTask;
  done?: boolean;
  onToggle?: () => void;
};
