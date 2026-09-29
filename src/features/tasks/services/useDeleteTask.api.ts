import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { TASK_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { TaskScope } from "@/features/tasks/types/task.types";
import { invalidateTaskQueries } from "./helpers/invalidateTaskQueries.helper";

export interface DeleteTaskVars {
  taskId: string;
  scope: TaskScope;
}

// DELETE /tasks/:id — soft-delete no backend, sem endpoint de restauração
// hoje; do ponto de vista do frontend é irreversível (RDN Tasks §7).
export function useDeleteTask() {
  const queryClient = useQueryClient();

  return useRequestMutation<void, DeleteTaskVars>({
    requestConfig: ({ taskId }) => ({
      endpoint: TASK_ENDPOINTS.DELETE(taskId),
      method: "DELETE",
    }),
    onSuccess: (_data, { taskId, scope }) => {
      invalidateTaskQueries(queryClient, { scope, taskId });
      queryClient.removeQueries({ queryKey: ["tasks", "detail", taskId] });
    },
  });
}

export default useDeleteTask;
