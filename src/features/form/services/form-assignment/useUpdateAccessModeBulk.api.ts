import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { FORM_ASSIGNMENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";

export type FormAssignmentAccessMode = "restricted" | "open";

export interface UpdateAccessModeBulkResult {
  updatedIds: string[];
  // Já estavam no modo pedido
  unchangedIds: string[];
  // Recusados pela mesma regra da edição individual (ex.: projeto publicado sem avaliador indo pra restrito)
  skipped: { id: string; reason: string }[];
  notFoundIds: string[];
}

export interface UpdateAccessModeBulkVars {
  eventId: string;
  assignmentIds: string[];
  accessMode: FormAssignmentAccessMode;
}

// PATCH events/:eventId/form-assignments/batch/access-mode — troca aberto/restrito de vários vínculos.
export function useUpdateAccessModeBulk() {
  const queryClient = useQueryClient();

  return useRequestMutation<Response<UpdateAccessModeBulkResult>, UpdateAccessModeBulkVars>({
    requestConfig: ({ eventId, assignmentIds, accessMode }) => ({
      endpoint: FORM_ASSIGNMENT_ENDPOINTS.BULK_ACCESS_MODE(eventId),
      method: "PATCH",
      data: { assignmentIds, accessMode },
    }),
    onSuccess: (_data, { eventId }) => {
      // Vínculos aparecem por projeto, por form e na listagem do evento; o "Em atenção" dos projetos
      // (restrito sem avaliador) também muda.
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "form-assignments"] });
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects"] });
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "forms"] });
    },
  });
}

export default useUpdateAccessModeBulk;
