import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { ACTIVITY_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { ActivityLastSeen } from "@/features/activities/types/activity-last-seen.types";
import type { MarkSeenDto } from "./activity.dto.types";
import { invalidateActivityQueries } from "./helpers/invalidateActivityQueries.helper";

// POST /activities/last-seen/mark-seen — createdAt nunca é enviado, o
// backend busca a atividade por id e confirma que pertence ao escopo.
export function useMarkActivitySeen() {
  const queryClient = useQueryClient();

  return useRequestMutation<ActivityLastSeen, MarkSeenDto>({
    requestConfig: (dto) => ({
      endpoint: ACTIVITY_ENDPOINTS.MARK_SEEN,
      method: "POST",
      data: dto,
    }),
    onSuccess: (_data, { scope, eventId }) => {
      invalidateActivityQueries(queryClient, { scope, eventId });
    },
  });
}

export default useMarkActivitySeen;
