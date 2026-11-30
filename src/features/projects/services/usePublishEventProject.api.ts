import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { PROJECT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";

export interface PublishEventProjectVars {
  eventId: string;
  projectId: string;
}

// POST events/:eventId/projects/:id/publish — backend exige ≥1
// FormAssignment, todos apontando pra form published, soma de pesos = 100
// se algum definido. Erro real de regra de negócio vem via toast (4xx).
export function usePublishEventProject() {
  const queryClient = useQueryClient();

  return useRequestMutation<EditProjectItem, PublishEventProjectVars>({
    requestConfig: ({ eventId, projectId }) => ({
      endpoint: PROJECT_ENDPOINTS.PUBLISH(eventId, projectId),
      method: "POST",
    }),
    onSuccess: (_data, { eventId, projectId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects"] });
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects", projectId] });
    },
  });
}

export default usePublishEventProject;
