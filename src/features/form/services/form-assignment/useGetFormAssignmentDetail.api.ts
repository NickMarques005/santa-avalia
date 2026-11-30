import { useMemo } from "react";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { FORM_ASSIGNMENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

// GET events/:eventId/form-assignments/:id — detalhe denormalizado de 1
// vínculo (mesmo shape de useListEventFormAssignments, 1 item só), usado
// pela página dedicada /projetos/vinculos/:id numa navegação direta (sem
// depender do item já estar em memória de uma listagem anterior).
export function useGetFormAssignmentDetail(eventId: string | null, assignmentId?: string | null) {
  const enabled = !!eventId && !!assignmentId;
  const key = useMemo(
    () => ["events", eventId ?? "", "form-assignments", assignmentId ?? ""],
    [eventId, assignmentId],
  );

  return useRequestQuery<SessionFormAssignmentItem>(
    key,
    {
      endpoint:
        eventId && assignmentId ? FORM_ASSIGNMENT_ENDPOINTS.GET_BY_ID(eventId, assignmentId) : "",
      method: "GET",
    },
    {
      enabled,
      select: (raw) => {
        if (raw && typeof raw === "object" && "data" in raw) {
          return (raw as { data: SessionFormAssignmentItem }).data;
        }
        return raw as SessionFormAssignmentItem;
      },
    },
  );
}

export default useGetFormAssignmentDetail;
