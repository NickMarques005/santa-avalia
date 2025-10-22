import { AppTask } from "@/shared/types/features/task/task.types";

export interface EventTaskCardProps {
  task: AppTask;
  onOpenMenu?: (id: string) => void;
}