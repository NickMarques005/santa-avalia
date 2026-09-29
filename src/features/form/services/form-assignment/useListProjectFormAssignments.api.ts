import { useMemo } from "react";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { FORM_ASSIGNMENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { FormAssignment } from "@/features/form/types/form-assignment.types";

// GET events/:eventId/projects/:projectId/form-assignments — lista simples,
// sem paginação (um projeto raramente tem mais que uns poucos forms
// vinculados). QueryKey de propósito aninhada sob ["...,"projects",
// projectId,...] — invalidar ["events",eventId,"projects"] (usado pelo
// socket em form_assignment_deleted, sem projectId resolvível) cascateia
// e invalida esta lista também, por prefixo.
export function useListProjectFormAssignments(
  eventId: string | null,
  projectId?: string | null,
  opts?: { enabled?: boolean },
) {
  const enabled = (opts?.enabled ?? true) && !!eventId && !!projectId;
  const key = useMemo(
    () => ["events", eventId ?? "", "projects", projectId ?? "", "form-assignments"],
    [eventId, projectId],
  );

  return useRequestQuery<FormAssignment[]>(
    key,
    {
      endpoint:
        eventId && projectId ? FORM_ASSIGNMENT_ENDPOINTS.LIST(eventId, projectId) : "",
      method: "GET",
    },
    {
      enabled,
      staleTime: 1000 * 60 * 2,
      select: (raw) => {
        if (raw && typeof raw === "object" && "data" in raw) {
          return (raw as { data: FormAssignment[] }).data ?? [];
        }
        return (raw as FormAssignment[]) ?? [];
      },
    },
  );
}

export default useListProjectFormAssignments;
