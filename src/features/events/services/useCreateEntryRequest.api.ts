import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_INVITATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { CreateEntryRequestResult } from "@/features/events/types/eventInvitation.types";

interface CreateEntryRequestResponse {
  success: boolean;
  message: string;
  data: CreateEntryRequestResult;
}

// POST events/:id/invitations/entry-request — sem body. Resposta bifurca:
// registration.requireApproval === false -> entra na hora ({joined:true});
// caso contrário, cria um EventInvitation pendente ({joined:false, invitation}).
export function useCreateEntryRequest() {
  const queryClient = useQueryClient();

  return useRequestMutation<CreateEntryRequestResponse, string>({
    requestConfig: (eventId) => ({
      endpoint: EVENT_INVITATION_ENDPOINTS.CREATE_ENTRY_REQUEST(eventId),
      method: "POST",
    }),
    onSuccess: () => {
      // isUserMember/isOpenForRegistration mudam nas listagens de evento
      queryClient.invalidateQueries({ queryKey: ["events"] });
    },
  });
}

export default useCreateEntryRequest;
