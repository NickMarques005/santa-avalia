import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_INVITATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

interface AcceptInvitationVariables {
  eventId: string;
  invitationId: string;
}

interface AcceptInvitationResponse {
  success: boolean;
  message: string;
}

// POST events/:id/invitations/:invitationId/accept — entry_invite: só o
// convidado (targetId). entry_request: qualquer organizador atual.
export function useAcceptInvitation() {
  const queryClient = useQueryClient();

  return useRequestMutation<AcceptInvitationResponse, AcceptInvitationVariables>({
    requestConfig: ({ eventId, invitationId }) => ({
      endpoint: EVENT_INVITATION_ENDPOINTS.ACCEPT(eventId, invitationId),
      method: "POST",
    }),
    onSuccess: (_data, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "members"] });
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "invitations"] });
      queryClient.invalidateQueries({ queryKey: ["events"] });
    },
  });
}

export default useAcceptInvitation;
