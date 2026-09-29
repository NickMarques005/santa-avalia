import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

export interface AddEventMembersItem {
  userId: string;
  isOrganizer?: boolean;
}

interface AddEventMembersVariables {
  eventId: string;
  members: AddEventMembersItem[];
}

export interface AddEventMembersResult {
  added: string[];
  skipped: { userId: string; reason: string }[];
  warnings: { userId: string; reason: string }[];
}

interface AddEventMembersResponse {
  success: boolean;
  message: string;
  data: AddEventMembersResult;
}

// POST events/:id/members — adição direta, só funciona se
// settings.registration.allowDirectAdd estiver ligado (senão o backend
// retorna 403). Processa cada item independente — parte do lote pode falhar
// sem derrubar o resto (ver AddEventMembersResult.skipped/warnings).
export function useAddEventMembers() {
  const queryClient = useQueryClient();

  return useRequestMutation<AddEventMembersResponse, AddEventMembersVariables>({
    requestConfig: ({ eventId, members }) => ({
      endpoint: EVENT_ENDPOINTS.ADD_MEMBERS(eventId),
      method: "POST",
      data: { members },
    }),
    onSuccess: (_data, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "members"] });
    },
  });
}

export default useAddEventMembers;
