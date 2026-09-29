import { useMemo } from "react";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { FORM_ASSIGNMENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { FormAssignment } from "@/features/form/types/form-assignment.types";

// GET events/:eventId/forms/:formId/form-assignments — direção inversa de
// useListProjectFormAssignments (por formId em vez de projectId), pra
// popular "Projetos vinculados" no detalhe do Form. Endpoint ainda não
// existe no backend, ver progress/RDN-3E-form-linked-projects-endpoint.md
// §2 — enquanto isso, a query sempre volta vazia/erro 404, e a seção
// degrada pro EmptyStateFallback.
export function useListFormProjectAssignments(
  eventId: string | null,
  formId?: string | null,
  opts?: { enabled?: boolean },
) {
  const enabled = (opts?.enabled ?? true) && !!eventId && !!formId;
  const key = useMemo(
    () => ["events", eventId ?? "", "forms", formId ?? "", "form-assignments"],
    [eventId, formId],
  );

  return useRequestQuery<FormAssignment[]>(
    key,
    {
      endpoint: eventId && formId ? FORM_ASSIGNMENT_ENDPOINTS.LIST_BY_FORM(eventId, formId) : "",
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

export default useListFormProjectAssignments;
