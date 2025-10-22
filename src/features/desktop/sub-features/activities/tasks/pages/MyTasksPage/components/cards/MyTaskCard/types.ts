import { AppTask } from "@/shared/types/features/task/task.types";

export type MyTaskCardProps = {
  task: AppTask;
  onToggleDone: (id: string) => void;
  onOpenMenu: (id: string) => void;
};