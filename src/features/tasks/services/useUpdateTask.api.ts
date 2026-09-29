import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { TASK_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { ManualTask, TaskScope } from "@/features/tasks/types/task.types";
import type { UpdateTaskDto } from "./task.dto.types";
import { invalidateTaskQueries } from "./helpers/invalidateTaskQueries.helper";

export interface UpdateTaskVars {
  taskId: string;
  scope: TaskScope;
  payload: UpdateTaskDto;
}

// PATCH /tasks/:id — só metadados. Mudança de status vai por
// useUpdateTaskStatus (endpoint dedicado).
export function useUpdateTask() {
  const queryClient = useQueryClient();

  return useRequestMutation<ManualTask, UpdateTaskVars>({
    requestConfig: ({ taskId, payload }) => ({
      endpoint: TASK_ENDPOINTS.UPDATE(taskId),
      method: "PATCH",
      data: payload,
    }),
    onSuccess: (_data, { taskId, scope }) => {
      invalidateTaskQueries(queryClient, { scope, taskId });
    },
  });
}

export default useUpdateTask;
