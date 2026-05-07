import { AppTask } from "@/shared/types/features/task/task.types";

export interface DefaultTaskCardProps {
  task: AppTask;
  variant?: "grid" | "list";
  onClick?: (task: AppTask) => void;
  onMenuClick?: (taskId: string) => void;
}