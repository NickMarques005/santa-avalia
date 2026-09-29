import { useCallback } from "react";
import { LuRotateCcw, LuCircleX, LuTrash2 } from "react-icons/lu";
import type { ManualTask } from "@/features/tasks/types/task.types";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useUpdateTaskStatus } from "@/features/tasks/services/useUpdateTaskStatus.api";
import { useDeleteTask } from "@/features/tasks/services/useDeleteTask.api";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

function downloadMyTasksCSV(tasks: ManualTask[], filename: string) {
  const headers = ["ID", "Título", "Status", "Prioridade", "Prazo", "Criado em"];
  const rows = tasks.map((t) => [
    t.id,
    `"${t.title.replace(/"/g, '""')}"`,
    t.status,
    t.priority ?? "",
    t.dueDate ?? "",
    t.createdAt,
  ]);
  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}

interface UseMyTaskActionsParams {
  tasks: ManualTask[];
}

export function useMyTaskActions({ tasks }: UseMyTaskActionsParams) {
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const { error } = useRequestToast();
  const statusMutation = useUpdateTaskStatus();
  const deleteMutation = useDeleteTask();

  const setStatus = useCallback(
    async (task: ManualTask, status: ManualTask["status"]) => {
      try {
        await statusMutation.mutateAsync({ taskId: task.id, scope: task.scope, status });
      } catch (e) {
        error(extractErrorMessage(e, "Não foi possível atualizar o status."));
      }
    },
    [statusMutation, error],
  );

  const handleExport = useCallback(() => {
    const timestamp = new Date().toISOString().split("T")[0];
    downloadMyTasksCSV(tasks, `minhas-tarefas-${timestamp}.csv`);
  }, [tasks]);

  const handleMarkDone = useCallback((task: ManualTask) => setStatus(task, "done"), [setStatus]);

  const handleMarkTodo = useCallback(
    (task: ManualTask) => {
      confirmAndRun(() => setStatus(task, "todo"), {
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
    [confirmAndRun, setStatus],
  );

  const handleCancel = useCallback(
    (task: ManualTask) => {
      confirmAndRun(() => setStatus(task, "cancelled"), {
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
    [confirmAndRun, setStatus],
  );

  const handleRemove = useCallback(
    (task: ManualTask) => {
      confirmAndRun(
        async () => {
          try {
            await deleteMutation.mutateAsync({ taskId: task.id, scope: task.scope });
          } catch (e) {
            error(extractErrorMessage(e, "Não foi possível excluir a tarefa."));
          }
        },
        {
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
        },
      );
    },
    [confirmAndRun, deleteMutation, error],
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
