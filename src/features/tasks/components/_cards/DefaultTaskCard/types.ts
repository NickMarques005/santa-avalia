import type { ManualTask } from "@/features/tasks/types/task.types";

export interface DefaultTaskCardProps {
  task: ManualTask;
  variant?: "grid" | "list";
  onClick?: (task: ManualTask) => void;
  onEdit?: (task: ManualTask) => void;
  onMarkDone?: (task: ManualTask) => void;
  onMarkTodo?: (task: ManualTask) => void;
  onCancel?: (task: ManualTask) => void;
  onRemove?: (task: ManualTask) => void;
}
