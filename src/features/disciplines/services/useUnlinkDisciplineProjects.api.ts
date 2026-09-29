import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { DISCIPLINE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";

export interface UnlinkDisciplineProjectsResult {
  unlinkedCount: number;
  unlinkedProjectIds: string[];
}

export interface UnlinkDisciplineProjectsVars {
  eventId: string;
  disciplineId: string;
  // Omitido/vazio = desvincula de todos os projetos atualmente vinculados
  // (backend resolve a lista, sem o frontend precisar mandar tudo).
  projectIds?: string[];
}

// POST events/:eventId/disciplines/:disciplineId/projects/unlink — 1
// updateMany ($pull do disciplineId) no backend em vez de 1 PATCH por
// projeto (ver progress/RDN-3L-bulk-unlink-endpoints.md). Endpoint ainda
// não existe no servidor — usado por useDisciplineDetailActions assim que
// o backend publicar.
export function useUnlinkDisciplineProjects() {
  const queryClient = useQueryClient();

  return useRequestMutation<
    Response<UnlinkDisciplineProjectsResult>,
    UnlinkDisciplineProjectsVars
  >({
    requestConfig: ({ eventId, disciplineId, projectIds }) => ({
      endpoint: DISCIPLINE_ENDPOINTS.UNLINK_PROJECTS_BULK(eventId, disciplineId),
      method: "POST",
      data: projectIds && projectIds.length > 0 ? { projectIds } : {},
    }),
    onSuccess: (_data, { eventId, disciplineId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "disciplines"] });
      queryClient.invalidateQueries({
        queryKey: ["events", eventId, "disciplines", disciplineId],
      });
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects"] });
    },
  });
}

export default useUnlinkDisciplineProjects;
