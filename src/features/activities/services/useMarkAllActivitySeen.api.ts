import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { ACTIVITY_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { ActivityLastSeen } from "@/features/activities/types/activity-last-seen.types";
import type { MarkAllSeenDto } from "./activity.dto.types";
import { invalidateActivityQueries } from "./helpers/invalidateActivityQueries.helper";

// POST /activities/last-seen/mark-all-seen — latestCreatedAt nunca é
// enviado, o backend calcula. Em scope:"global" também faz cascade pra
// UserActivity.isRead=true, então sempre invalida "mine" (não só last-seen).
export function useMarkAllActivitySeen() {
  const queryClient = useQueryClient();

  return useRequestMutation<ActivityLastSeen, MarkAllSeenDto>({
    requestConfig: (dto) => ({
      endpoint: ACTIVITY_ENDPOINTS.MARK_ALL_SEEN,
      method: "POST",
      data: dto,
    }),
    onSuccess: (_data, { scope, eventId }) => {
      invalidateActivityQueries(queryClient, { scope, eventId });
    },
  });
}

export default useMarkAllActivitySeen;
