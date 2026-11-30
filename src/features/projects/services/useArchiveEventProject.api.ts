import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { PROJECT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";

export interface ArchiveEventProjectVars {
  eventId: string;
  projectId: string;
}

// PATCH events/:eventId/projects/:id/archive
export function useArchiveEventProject() {
  const queryClient = useQueryClient();

  return useRequestMutation<EditProjectItem, ArchiveEventProjectVars>({
    requestConfig: ({ eventId, projectId }) => ({
      endpoint: PROJECT_ENDPOINTS.ARCHIVE(eventId, projectId),
      method: "PATCH",
    }),
    onSuccess: (_data, { eventId, projectId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects"] });
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects", projectId] });
    },
  });
}

export default useArchiveEventProject;
