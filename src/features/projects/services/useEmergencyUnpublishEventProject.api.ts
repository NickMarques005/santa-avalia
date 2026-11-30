import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { PROJECT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";

export interface EmergencyUnpublishEventProjectVars {
  eventId: string;
  projectId: string;
}

// POST events/:eventId/projects/:id/unpublish/emergency-override — ignora
// o bloqueio de avaliação concluída. Backend exige organizador/admin
// (requireOrganizerOrAdmin); grava EventActivity kind
// "project-emergency-unpublished", diferenciado do unpublish normal.
export function useEmergencyUnpublishEventProject() {
  const queryClient = useQueryClient();

  return useRequestMutation<EditProjectItem, EmergencyUnpublishEventProjectVars>({
    requestConfig: ({ eventId, projectId }) => ({
      endpoint: PROJECT_ENDPOINTS.UNPUBLISH_EMERGENCY(eventId, projectId),
      method: "POST",
    }),
    onSuccess: (_data, { eventId, projectId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects"] });
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects", projectId] });
    },
  });
}

export default useEmergencyUnpublishEventProject;
