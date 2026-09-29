import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

interface RemoveEventOrganizerVariables {
  eventId: string;
  memberId: string;
}

interface RemoveEventOrganizerResponse {
  success: boolean;
  message: string;
}

// DELETE events/:id/organizers/:memberId — demove organizador (continua
// membro comum). Bloqueado no backend se for o único organizador restante.
export function useRemoveEventOrganizer() {
  const queryClient = useQueryClient();

  return useRequestMutation<RemoveEventOrganizerResponse, RemoveEventOrganizerVariables>({
    requestConfig: ({ eventId, memberId }) => ({
      endpoint: EVENT_ENDPOINTS.REMOVE_ORGANIZER(eventId, memberId),
      method: "DELETE",
    }),
    onSuccess: (_data, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "members"] });
    },
  });
}

export default useRemoveEventOrganizer;
