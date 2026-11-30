import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { PROJECT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";

export interface UnpublishEventProjectVars {
  eventId: string;
  projectId: string;
}

// POST events/:eventId/projects/:id/unpublish — bloqueado com 409 se há
// Evaluation completed vinculada (hoje sempre 0 na prática, ver RDN de
// backend seção 4) — nesse caso usar useEmergencyUnpublishEventProject.
export function useUnpublishEventProject() {
  const queryClient = useQueryClient();

  return useRequestMutation<EditProjectItem, UnpublishEventProjectVars>({
    requestConfig: ({ eventId, projectId }) => ({
      endpoint: PROJECT_ENDPOINTS.UNPUBLISH(eventId, projectId),
      method: "POST",
    }),
    onSuccess: (_data, { eventId, projectId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects"] });
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects", projectId] });
    },
  });
}

export default useUnpublishEventProject;
