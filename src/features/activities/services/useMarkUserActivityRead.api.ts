import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { ACTIVITY_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { UserActivity } from "@/features/activities/types/activity.types";
import type { MarkUserActivityReadDto } from "./activity.dto.types";

// PATCH /activities/mine/:id/read — único mecanismo de leitura de
// UserActivity (isRead próprio, não passa pelo watermark ActivityLastSeen).
export function useMarkUserActivityRead() {
  const queryClient = useQueryClient();

  return useRequestMutation<UserActivity, MarkUserActivityReadDto>({
    requestConfig: ({ id, read }) => ({
      endpoint: ACTIVITY_ENDPOINTS.MARK_USER_READ(id),
      method: "PATCH",
      data: { read: read ?? true },
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["activities", "mine"] });
    },
  });
}

export default useMarkUserActivityRead;
