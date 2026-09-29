import { useState } from "react";
import { MdOutlineTaskAlt } from "react-icons/md";
import { LuRotateCcw } from "react-icons/lu";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useUpdateTaskChecklistItem } from "@/features/tasks/services/useUpdateTaskChecklistItem.api";
import { useUpdateTaskStatus } from "@/features/tasks/services/useUpdateTaskStatus.api";
import type {
  ManualTask,
  ManualTaskStatus,
  TaskChecklistItem,
} from "@/features/tasks/types/task.types";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export interface UseTaskDetailsBehaviorParams {
  task: ManualTask;
}

// Estado local otimista do checklist/status — a tela de detalhes é remontada
// por task.id (mesmo padrão do EditTaskSidebar), então isso reseta sozinho
// quando outra tarefa é aberta.
export function useTaskDetailsBehavior({ task }: UseTaskDetailsBehaviorParams) {
  const { error } = useRequestToast();
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const [checklist, setChecklist] = useState<TaskChecklistItem[]>(task.checklist ?? []);
  const [taskStatus, setTaskStatus] = useState<ManualTaskStatus>(task.status);

  const toggleMutation = useUpdateTaskChecklistItem();
  const statusMutation = useUpdateTaskStatus();

  const changeStatus = async (status: ManualTaskStatus) => {
    try {
      await statusMutation.mutateAsync({ taskId: task.id, scope: task.scope, status });
      setTaskStatus(status);
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível atualizar o status."));
    }
  };

  const toggleItem = async (item: TaskChecklistItem) => {
    const nextDone = !item.done;
    const allDoneAfter = checklist.every((i) => (i.id === item.id ? nextDone : i.done));

    setChecklist((prev) => prev.map((i) => (i.id === item.id ? { ...i, done: nextDone } : i)));

    try {
      await toggleMutation.mutateAsync({
        taskId: task.id,
        itemId: item.id,
        scope: task.scope,
        done: nextDone,
      });
    } catch (e) {
      setChecklist((prev) => prev.map((i) => (i.id === item.id ? { ...i, done: item.done } : i)));
      error(extractErrorMessage(e, "Não foi possível atualizar o item do checklist."));
      return;
    }

    if (nextDone && allDoneAfter && taskStatus !== "done" && taskStatus !== "cancelled") {
      confirmAndRun(() => changeStatus("done"), {
        title: "Concluir tarefa",
        description: (
          <>
            Todos os itens do checklist foram concluídos. Deseja marcar a tarefa{" "}
            <strong>&quot;{task.title}&quot;</strong> como concluída também?
          </>
        ),
        confirmText: "Marcar como concluída",
        cancelText: "Não, deixar como está",
        danger: false,
        icon: MdOutlineTaskAlt,
      });
    } else if (!nextDone && taskStatus === "done") {
      confirmAndRun(() => changeStatus("todo"), {
        title: "Reabrir tarefa",
        description: (
          <>
            Você desmarcou um item do checklist de uma tarefa já concluída. Deseja reabrir a
            tarefa <strong>&quot;{task.title}&quot;</strong>?
          </>
        ),
        confirmText: "Reabrir tarefa",
        cancelText: "Não, manter concluída",
        danger: false,
        icon: LuRotateCcw,
      });
    }
  };

  return {
    checklist,
    taskStatus,
    toggleItem,
    isToggling: toggleMutation.isPending,
    changeStatus,
    isChangingStatus: statusMutation.isPending,
    confirmationProps,
  };
}

export default useTaskDetailsBehavior;
