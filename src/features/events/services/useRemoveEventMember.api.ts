import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

interface RemoveEventMemberVariables {
  eventId: string;
  memberId: string;
}

interface RemoveEventMemberResponse {
  success: boolean;
  message: string;
}

// DELETE events/:id/members/:memberId — bloqueado no backend se for o
// último organizador do evento (retorna erro, sem sucesso otimista aqui).
export function useRemoveEventMember() {
  const queryClient = useQueryClient();

  return useRequestMutation<RemoveEventMemberResponse, RemoveEventMemberVariables>({
    requestConfig: ({ eventId, memberId }) => ({
      endpoint: EVENT_ENDPOINTS.MEMBER(eventId, memberId),
      method: "DELETE",
    }),
    onSuccess: (_data, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "members"] });
    },
  });
}

export default useRemoveEventMember;
