import { useMemo } from "react";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EditFormDetail } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";

// GET events/:eventId/forms/:id — mesmo padrão de useGetEventDisciplineById:
// a API pode devolver o envelope {success,data} ou a entidade crua, então
// `select` desembrulha só na leitura (o cache guarda o valor cru).
export function useGetEventFormById(
  eventId: string | null,
  formId?: string,
  opts?: { enabled?: boolean },
) {
  const enabled = (opts?.enabled ?? true) && !!eventId && !!formId;
  const key = useMemo(
    () => ["events", eventId ?? "", "forms", formId ?? ""],
    [eventId, formId],
  );

  return useRequestQuery<EditFormDetail | null>(
    key,
    {
      endpoint: eventId && formId ? FORM_ENDPOINTS.GET_BY_ID(eventId, formId) : "",
      method: "GET",
    },
    {
      enabled,
      staleTime: 1000 * 60 * 2,
      select: (raw) => {
        if (raw && typeof raw === "object" && "data" in raw) {
          return (raw as { data: EditFormDetail | null }).data ?? null;
        }
        return (raw as EditFormDetail | null) ?? null;
      },
    },
  );
}

export default useGetEventFormById;
