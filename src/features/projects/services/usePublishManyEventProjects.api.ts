import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { PROJECT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";

export interface PublishManyEventProjectsVars {
  eventId: string;
  projectIds: string[];
}

export interface PublishManyEventProjectsResult {
  published: string[];
  failed: { id: string; reason: string }[];
}

// POST events/:eventId/projects/publish { ids } — 1 chamada para o lote inteiro; cada projeto passa
// pelas mesmas regras do publish singular no backend e falha isolado (não aborta os demais).
export function usePublishManyEventProjects() {
  const queryClient = useQueryClient();

  return useRequestMutation<Response<PublishManyEventProjectsResult>, PublishManyEventProjectsVars>({
    requestConfig: ({ eventId, projectIds }) => ({
      endpoint: PROJECT_ENDPOINTS.PUBLISH_MANY(eventId),
      method: "POST",
      data: { ids: projectIds },
    }),
    onSuccess: (_data, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects"] });
    },
  });
}

export default usePublishManyEventProjects;
