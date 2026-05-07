import { AppTask } from "@/shared/types/features/task/task.types";

export interface EventTaskListProps {
  tasks: AppTask[];
  onOpenMenu?: (id: string) => void;
}
