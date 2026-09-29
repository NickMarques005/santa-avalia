import type { TaskChecklistItem } from "@/features/tasks/types/task.types";

export interface ChecklistFieldProps {
  value: TaskChecklistItem[];
  onChange: (items: TaskChecklistItem[]) => void;
  disabled?: boolean;
  // false ao criar uma tarefa nova — os subitens ainda não existem de fato,
  // então não faz sentido já poder marcá-los como concluídos (default: true).
  allowCheck?: boolean;
}
