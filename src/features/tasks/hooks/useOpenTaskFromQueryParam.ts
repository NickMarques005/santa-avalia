import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useGetTaskById } from "@/features/tasks/services";
import type { ManualTask } from "@/features/tasks/types/task.types";

/**
 * Lê `?taskId=` da URL (ex.: vindo do clique numa notificação de tarefa),
 * busca a tarefa e abre a sidebar de detalhes via `open`. Remove o param da
 * URL depois, pra não reabrir em re-renders/navegação de volta.
 */
export function useOpenTaskFromQueryParam(open: (task: ManualTask) => void) {
  const [searchParams, setSearchParams] = useSearchParams();
  const taskId = searchParams.get("taskId") ?? undefined;

  const { data: task } = useGetTaskById(taskId, { enabled: !!taskId });

  useEffect(() => {
    if (!taskId || !task) return;

    open(task);
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete("taskId");
        return next;
      },
      { replace: true },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [taskId, task]);
}
