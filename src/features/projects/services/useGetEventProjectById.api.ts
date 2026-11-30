import { useMemo } from "react";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { PROJECT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EditProjectDetail } from "@/features/events/subfeatures/edit/types/project/edit-project.types";

// GET events/:eventId/projects/:id — envelope {success,data} ou entidade
// crua, `select` desembrulha só na leitura (mesmo padrão de useGetEventFormById).
export function useGetEventProjectById(
  eventId: string | null,
  projectId?: string,
  opts?: { enabled?: boolean },
) {
  const enabled = (opts?.enabled ?? true) && !!eventId && !!projectId;
  const key = useMemo(
    () => ["events", eventId ?? "", "projects", projectId ?? ""],
    [eventId, projectId],
  );

  return useRequestQuery<EditProjectDetail | null>(
    key,
    {
      endpoint: eventId && projectId ? PROJECT_ENDPOINTS.GET_BY_ID(eventId, projectId) : "",
      method: "GET",
    },
    {
      enabled,
      staleTime: 1000 * 60 * 2,
      select: (raw) => {
        if (raw && typeof raw === "object" && "data" in raw) {
          return (raw as { data: EditProjectDetail | null }).data ?? null;
        }
        return (raw as EditProjectDetail | null) ?? null;
      },
    },
  );
}

export default useGetEventProjectById;
