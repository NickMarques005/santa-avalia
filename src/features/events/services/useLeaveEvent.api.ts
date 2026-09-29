import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

interface LeaveEventResponse {
  success: boolean;
  message: string;
}

// DELETE events/:id/leave — o próprio usuário sai do evento. Backend
// bloqueia se for o único organizador (leaveEvent, eventMembers.service.ts).
export function useLeaveEvent() {
  const queryClient = useQueryClient();

  return useRequestMutation<LeaveEventResponse, string>({
    requestConfig: (eventId) => ({
      endpoint: EVENT_ENDPOINTS.LEAVE(eventId),
      method: "DELETE",
    }),
    onSuccess: (_data, eventId) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "members"] });
      queryClient.invalidateQueries({ queryKey: ["events"] });
    },
  });
}

export default useLeaveEvent;
