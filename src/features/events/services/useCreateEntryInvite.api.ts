import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_INVITATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EventInvitation } from "@/features/events/types/eventInvitation.types";

interface CreateEntryInviteVariables {
  eventId: string;
  userId: string;
}

interface CreateEntryInviteResponse {
  success: boolean;
  message: string;
  data: EventInvitation;
}

// POST events/:id/invitations/entry-invite { userId } — só aceita 1 usuário
// por chamada (a API não é bulk); convites em lote disparam N chamadas em
// paralelo do lado do cliente.
export function useCreateEntryInvite() {
  const queryClient = useQueryClient();

  return useRequestMutation<CreateEntryInviteResponse, CreateEntryInviteVariables>({
    requestConfig: ({ eventId, userId }) => ({
      endpoint: EVENT_INVITATION_ENDPOINTS.CREATE_ENTRY_INVITE(eventId),
      method: "POST",
      data: { userId },
    }),
    onSuccess: (_data, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "invitations"] });
    },
  });
}

export default useCreateEntryInvite;
