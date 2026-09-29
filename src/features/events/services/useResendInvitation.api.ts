import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_INVITATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EventInvitation } from "@/features/events/types/eventInvitation.types";

interface ResendInvitationVariables {
  eventId: string;
  invitationId: string;
}

interface ResendInvitationResponse {
  success: boolean;
  message: string;
  data: EventInvitation;
}

// POST events/:id/invitations/:invitationId/resend — só entry_invite pendente;
// reseta expiresAt +7 dias.
export function useResendInvitation() {
  const queryClient = useQueryClient();

  return useRequestMutation<ResendInvitationResponse, ResendInvitationVariables>({
    requestConfig: ({ eventId, invitationId }) => ({
      endpoint: EVENT_INVITATION_ENDPOINTS.RESEND(eventId, invitationId),
      method: "POST",
    }),
    onSuccess: (_data, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "invitations"] });
    },
  });
}

export default useResendInvitation;
