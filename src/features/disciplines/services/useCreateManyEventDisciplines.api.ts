import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { DISCIPLINE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EditDisciplineItem } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";
import type { Response } from "@/shared/types/api/response.types";
import type { CreateEventDisciplineDto } from "./useCreateEventDiscipline.api";

export interface CreateManyEventDisciplinesResult {
  created: EditDisciplineItem[];
  failed: { name: string; reason: string }[];
}

export interface CreateManyEventDisciplinesVars {
  eventId: string;
  items: CreateEventDisciplineDto[];
}

// makeRequest devolve o corpo cru da resposta — {success, data, message,
// type} (ver handleSuccess no backend) — não desembrulha `data` sozinho.
// `useRequestMutation` (diferente de useRequestQuery) não tem `select`, então
// o unwrap fica por conta de quem consome (ver useDisciplineDraftsBehavior).
export function useCreateManyEventDisciplines() {
  const queryClient = useQueryClient();

  return useRequestMutation<
    Response<CreateManyEventDisciplinesResult>,
    CreateManyEventDisciplinesVars
  >({
    requestConfig: ({ eventId, items }) => ({
      endpoint: DISCIPLINE_ENDPOINTS.CREATE_MANY(eventId),
      method: "POST",
      data: { items },
    }),
    onSuccess: (_data, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "disciplines"] });
    },
  });
}

export default useCreateManyEventDisciplines;
