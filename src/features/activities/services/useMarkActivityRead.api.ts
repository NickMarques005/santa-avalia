import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { ACTIVITY_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { ActivityLastSeen } from "@/features/activities/types/activity-last-seen.types";
import type { MarkReadDto } from "./activity.dto.types";
import { invalidateActivityQueries } from "./helpers/invalidateActivityQueries.helper";

// PATCH /activities/last-seen/mark-read — marca só essa atividade como lida,
// sem avançar o watermark (ao contrário de useMarkActivitySeen). Só
// EventActivity/AppActivity (watermark); id de UserActivity retorna 400 no
// backend — use useMarkUserActivityRead pra essas.
export function useMarkActivityRead() {
  const queryClient = useQueryClient();

  return useRequestMutation<ActivityLastSeen, MarkReadDto>({
    requestConfig: (dto) => ({
      endpoint: ACTIVITY_ENDPOINTS.MARK_READ,
      method: "PATCH",
      data: dto,
    }),
    onSuccess: (_data, { scope, eventId }) => {
      invalidateActivityQueries(queryClient, { scope, eventId });
    },
  });
}

export default useMarkActivityRead;
