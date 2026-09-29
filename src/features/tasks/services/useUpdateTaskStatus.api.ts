import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { TASK_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { ManualTask, ManualTaskStatus, TaskScope } from "@/features/tasks/types/task.types";
import { invalidateTaskQueries } from "./helpers/invalidateTaskQueries.helper";

export interface UpdateTaskStatusVars {
  taskId: string;
  scope: TaskScope;
  status: ManualTaskStatus;
}

// PATCH /tasks/:id/status — endpoint dedicado pra concluir/cancelar/
// bloquear/reabrir. `confirmedBy` é setado pelo backend (audit-only, nunca
// enviado pelo cliente).
export function useUpdateTaskStatus() {
  const queryClient = useQueryClient();

  return useRequestMutation<ManualTask, UpdateTaskStatusVars>({
    requestConfig: ({ taskId, status }) => ({
      endpoint: TASK_ENDPOINTS.UPDATE_STATUS(taskId),
      method: "PATCH",
      data: { status },
    }),
    onSuccess: (_data, { taskId, scope }) => {
      invalidateTaskQueries(queryClient, { scope, taskId });
    },
  });
}

export default useUpdateTaskStatus;
