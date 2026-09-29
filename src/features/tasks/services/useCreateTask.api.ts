import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { TASK_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { ManualTask } from "@/features/tasks/types/task.types";
import type { CreateTaskDto } from "./task.dto.types";
import { invalidateTaskQueries } from "./helpers/invalidateTaskQueries.helper";

export function useCreateTask() {
  const queryClient = useQueryClient();

  return useRequestMutation<ManualTask, CreateTaskDto>({
    requestConfig: (payload) => ({
      endpoint: TASK_ENDPOINTS.CREATE,
      method: "POST",
      data: payload,
    }),
    onSuccess: (_data, payload) => {
      invalidateTaskQueries(queryClient, { scope: payload.scope });
    },
  });
}

export default useCreateTask;
