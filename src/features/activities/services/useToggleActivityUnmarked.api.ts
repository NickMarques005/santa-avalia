import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { ACTIVITY_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { ActivityLastSeen } from "@/features/activities/types/activity-last-seen.types";
import type { ToggleUnmarkedDto } from "./activity.dto.types";
import { invalidateActivityQueries } from "./helpers/invalidateActivityQueries.helper";

// PATCH /activities/last-seen/toggle-unmarked — só EventActivity/AppActivity
// (watermark). Id de UserActivity retorna 400 no backend.
export function useToggleActivityUnmarked() {
  const queryClient = useQueryClient();

  return useRequestMutation<ActivityLastSeen, ToggleUnmarkedDto>({
    requestConfig: (dto) => ({
      endpoint: ACTIVITY_ENDPOINTS.TOGGLE_UNMARKED,
      method: "PATCH",
      data: dto,
    }),
    onSuccess: (_data, { scope, eventId }) => {
      invalidateActivityQueries(queryClient, { scope, eventId });
    },
  });
}

export default useToggleActivityUnmarked;
