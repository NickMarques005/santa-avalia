import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_INVITATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

interface CancelInvitationVariables {
  eventId: string;
  invitationId: string;
}

interface CancelInvitationResponse {
  success: boolean;
  message: string;
}

// DELETE events/:id/invitations/:invitationId — só entry_invite pendente;
// ator = quem convidou (requesterId) ou organizador atual.
export function useCancelInvitation() {
  const queryClient = useQueryClient();

  return useRequestMutation<CancelInvitationResponse, CancelInvitationVariables>({
    requestConfig: ({ eventId, invitationId }) => ({
      endpoint: EVENT_INVITATION_ENDPOINTS.CANCEL(eventId, invitationId),
      method: "DELETE",
    }),
    onSuccess: (_data, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "invitations"] });
    },
  });
}

export default useCancelInvitation;
