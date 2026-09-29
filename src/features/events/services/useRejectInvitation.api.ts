import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_INVITATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

interface RejectInvitationVariables {
  eventId: string;
  invitationId: string;
}

interface RejectInvitationResponse {
  success: boolean;
  message: string;
}

// POST events/:id/invitations/:invitationId/reject — mesma autorização do accept.
export function useRejectInvitation() {
  const queryClient = useQueryClient();

  return useRequestMutation<RejectInvitationResponse, RejectInvitationVariables>({
    requestConfig: ({ eventId, invitationId }) => ({
      endpoint: EVENT_INVITATION_ENDPOINTS.REJECT(eventId, invitationId),
      method: "POST",
    }),
    onSuccess: (_data, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "invitations"] });
    },
  });
}

export default useRejectInvitation;
