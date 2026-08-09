import { useCallback } from "react";
import { LuRotateCcw, LuCircleX, LuTrash2 } from "react-icons/lu";
import type { ManualTask, ManualTaskStatus } from "@/features/tasks/types/task.types";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { downloadEventTasksCSV } from "@/features/tasks/helpers/eventTaskExport.helpers";

interface UseEventTasksActionsParams {
  filteredTasks: ManualTask[];
  onSetStatus: (taskId: string, status: ManualTaskStatus) => void;
  onRemoveTask: (taskId: string) => void;
}

export function useEventTasksActions({
  filteredTasks,
  onSetStatus,
  onRemoveTask,
}: UseEventTasksActionsParams) {
  const { confirmAndRun, confirmationProps } = useConfirmAction();

  const handleExport = useCallback(() => {
    const timestamp = new Date().toISOString().split("T")[0];
    downloadEventTasksCSV(filteredTasks, `tarefas-de-eventos-${timestamp}.csv`);
  }, [filteredTasks]);

  const handleMarkDone = useCallback(
    (task: ManualTask) => onSetStatus(task.id, "done"),
    [onSetStatus],
  );

  const handleMarkTodo = useCallback(
    (task: ManualTask) => {
      confirmAndRun(() => onSetStatus(task.id, "todo"), {
        title: "Reabrir tarefa",
        description: (
          <>
            Deseja reabrir a tarefa <strong>&quot;{task.title}&quot;</strong>? Ela
            volta para o status &quot;A fazer&quot;.
          </>
        ),
        confirmText: "Reabrir",
        cancelText: "Cancelar",
        danger: false,
        icon: LuRotateCcw,
      });
    },
    [confirmAndRun, onSetStatus],
  );

  const handleCancel = useCallback(
    (task: ManualTask) => {
      confirmAndRun(() => onSetStatus(task.id, "cancelled"), {
        title: "Cancelar tarefa",
        description: (
          <>
            Deseja cancelar a tarefa <strong>&quot;{task.title}&quot;</strong>?
            Ela continua na lista, marcada como cancelada.
          </>
        ),
        confirmText: "Cancelar tarefa",
        cancelText: "Voltar",
        danger: true,
        icon: LuCircleX,
      });
    },
    [confirmAndRun, onSetStatus],
  );

  const handleRemove = useCallback(
    (task: ManualTask) => {
      confirmAndRun(() => onRemoveTask(task.id), {
        title: "Excluir tarefa",
        description: (
          <>
            Excluir a tarefa <strong>&quot;{task.title}&quot;</strong>? Essa ação
            não pode ser desfeita.
          </>
        ),
        confirmText: "Excluir",
        cancelText: "Cancelar",
        danger: true,
        icon: LuTrash2,
      });
    },
    [confirmAndRun, onRemoveTask],
  );

  return { handleExport, handleMarkDone, handleMarkTodo, handleCancel, handleRemove, confirmationProps };
}