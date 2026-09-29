import { LuPencil, LuRotateCcw, LuCircleX, LuTrash2 } from "react-icons/lu";
import { MdOutlineTaskAlt } from "react-icons/md";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import type { ManualTask } from "@/features/tasks/types/task.types";

export type TaskCardActionValue = "edit" | "mark_done" | "mark_todo" | "cancel" | "remove";

export interface UseTaskCardActionsParams {
  task: ManualTask;
  onEdit?: (task: ManualTask) => void;
  onMarkDone?: (task: ManualTask) => void;
  onMarkTodo?: (task: ManualTask) => void;
  onCancel?: (task: ManualTask) => void;
  onRemove?: (task: ManualTask) => void;
  // DefaultTaskCard separa visualmente o "Excluir" quando a tarefa já está
  // cancelada — mantido como opção pra não mudar o visual existente lá.
  dividerBeforeRemoveWhenCancelled?: boolean;
}

// Centraliza o array de ações + dispatch que MyTaskCard/EventTaskCard/
// DefaultTaskCard duplicavam de forma praticamente idêntica. O clique no
// corpo do card abre os detalhes (ver páginas) — "Editar tarefa" no menu é o
// atalho direto pro EditTaskSidebar.
export function useTaskCardActions({
  task,
  onEdit,
  onMarkDone,
  onMarkTodo,
  onCancel,
  onRemove,
  dividerBeforeRemoveWhenCancelled = false,
}: UseTaskCardActionsParams) {
  const actions: ActionDropdownOption<TaskCardActionValue>[] = [
    ...(onEdit ? [{ label: "Editar tarefa", value: "edit" as const, icon: LuPencil }] : []),
    ...(task.status !== "done"
      ? [
          {
            label: "Marcar como concluída",
            value: "mark_done" as const,
            icon: MdOutlineTaskAlt,
          },
        ]
      : [
          {
            label: "Reabrir tarefa",
            value: "mark_todo" as const,
            icon: LuRotateCcw,
          },
        ]),
    ...(task.status !== "cancelled"
      ? [
          {
            label: "Cancelar tarefa",
            value: "cancel" as const,
            icon: LuCircleX,
          },
        ]
      : []),
    ...(onRemove
      ? [
          {
            label: "Excluir tarefa",
            value: "remove" as const,
            icon: LuTrash2,
            variant: "danger" as const,
            hasBottomDivider: dividerBeforeRemoveWhenCancelled && task.status === "cancelled",
          },
        ]
      : []),
  ];

  const handleSelect = (value: TaskCardActionValue) => {
    if (value === "edit") onEdit?.(task);
    if (value === "mark_done") onMarkDone?.(task);
    if (value === "mark_todo") onMarkTodo?.(task);
    if (value === "cancel") onCancel?.(task);
    if (value === "remove") onRemove?.(task);
  };

  return { actions, handleSelect };
}

export default useTaskCardActions;
