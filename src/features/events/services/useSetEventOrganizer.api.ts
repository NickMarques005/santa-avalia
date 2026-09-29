import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

interface SetEventOrganizerVariables {
  eventId: string;
  memberId: string;
}

interface SetEventOrganizerResponse {
  success: boolean;
  message: string;
}

// POST events/:id/organizers { memberId } — promove um membro existente a
// organizador. Backend valida que o alvo já é membro e tem role global
// gerente/administrador.
export function useSetEventOrganizer() {
  const queryClient = useQueryClient();

  return useRequestMutation<SetEventOrganizerResponse, SetEventOrganizerVariables>({
    requestConfig: ({ eventId, memberId }) => ({
      endpoint: EVENT_ENDPOINTS.SET_ORGANIZER(eventId),
      method: "POST",
      data: { memberId },
    }),
    onSuccess: (_data, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "members"] });
    },
  });
}

export default useSetEventOrganizer;
