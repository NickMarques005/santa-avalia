import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { PROJECT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";

export interface UnarchiveEventProjectVars {
  eventId: string;
  projectId: string;
}

// PATCH events/:eventId/projects/:id/unarchive
export function useUnarchiveEventProject() {
  const queryClient = useQueryClient();

  return useRequestMutation<EditProjectItem, UnarchiveEventProjectVars>({
    requestConfig: ({ eventId, projectId }) => ({
      endpoint: PROJECT_ENDPOINTS.UNARCHIVE(eventId, projectId),
      method: "PATCH",
    }),
    onSuccess: (_data, { eventId, projectId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects"] });
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects", projectId] });
    },
  });
}

export default useUnarchiveEventProject;
