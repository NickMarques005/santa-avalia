import { useCallback } from "react";
import { LuRotateCcw, LuCircleX, LuTrash2 } from "react-icons/lu";
import type {
  ManualTask,
  ManualTaskStatus,
} from "@/features/tasks/types/task.types";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";

interface UseEventTaskActionsParams {
  filteredTasks: ManualTask[];
  onSetStatus: (taskId: string, status: ManualTaskStatus) => void;
  onRemoveTask: (taskId: string) => void;
}

function downloadTasksCSV(tasks: ManualTask[], filename: string) {
  const headers = [
    "ID",
    "Título",
    "Status",
    "Prioridade",
    "Prazo",
    "Responsáveis",
    "Criado em",
  ];
  const rows = tasks.map((t) => [
    t.id,
    `"${t.title.replace(/"/g, '""')}"`,
    t.status,
    t.priority ?? "",
    t.dueDate ?? "",
    (t.assignees ?? []).map((a) => a.name).join(" | "),
    t.createdAt,
  ]);
  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}

export function useEventTaskActions({
  filteredTasks,
  onSetStatus,
  onRemoveTask,
}: UseEventTaskActionsParams) {
  const { confirmAndRun, confirmationProps } = useConfirmAction();

  const handleExport = useCallback(() => {
    const timestamp = new Date().toISOString().split("T")[0];
    downloadTasksCSV(filteredTasks, `tarefas-evento-${timestamp}.csv`);
  }, [filteredTasks]);

  // Marcar como concluída não pede confirmação — ação de baixo risco,
  // facilmente revertida via "Reabrir tarefa".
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

  // Exclusão é irreversível — diferente de cancelar, que só muda status e
  // preserva a task na lista (ver tasks-rules.txt).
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

  return {
    handleExport,
    handleMarkDone,
    handleMarkTodo,
    handleCancel,
    handleRemove,
    confirmationProps,
  };
}