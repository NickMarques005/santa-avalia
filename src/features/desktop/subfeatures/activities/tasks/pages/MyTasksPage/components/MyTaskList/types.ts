import { AppTask } from "@/shared/types/features/task/task.types";

export type MyTaskListProps = {
  tasks: AppTask[];
  onToggleDone: (id: string) => void;
  onOpenMenu: (id: string) => void;
};