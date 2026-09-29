import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { TASK_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { ManualTask, TaskScope } from "@/features/tasks/types/task.types";
import { invalidateTaskQueries } from "./helpers/invalidateTaskQueries.helper";

export interface UpdateTaskChecklistItemVars {
  taskId: string;
  itemId: string;
  scope: TaskScope;
  done: boolean;
}

// PATCH /tasks/:id/checklist/:itemId — endpoint dedicado (não reenvia o
// checklist inteiro) pra marcar/desmarcar um único item sem risco de
// sobrescrever mudanças concorrentes de outro assignee.
export function useUpdateTaskChecklistItem() {
  const queryClient = useQueryClient();

  return useRequestMutation<ManualTask, UpdateTaskChecklistItemVars>({
    requestConfig: ({ taskId, itemId, done }) => ({
      endpoint: TASK_ENDPOINTS.UPDATE_CHECKLIST_ITEM(taskId, itemId),
      method: "PATCH",
      data: { done },
    }),
    onSuccess: (_data, { taskId, scope }) => {
      invalidateTaskQueries(queryClient, { scope, taskId });
    },
  });
}

export default useUpdateTaskChecklistItem;
