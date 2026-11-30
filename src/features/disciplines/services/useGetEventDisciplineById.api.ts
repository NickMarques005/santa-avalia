import { useMemo } from "react";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { DISCIPLINE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EditDisciplineDetail } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";

// GET events/:eventId/disciplines/:id — mesmo padrão de useGetEventBySlug: a
// API pode devolver o envelope {success,data} ou a entidade crua, então
// `select` desembrulha só na leitura (o cache guarda o valor cru). Tipado
// como EditDisciplineDetail (não só EditDisciplineItem) porque o backend já
// devolve `recentActivity` nesse GET (getDisciplineDetailService) — ver
// useDisciplineDetail.ts, que consome esse campo direto em vez de mock.
export function useGetEventDisciplineById(
  eventId: string | null,
  disciplineId?: string,
  opts?: { enabled?: boolean },
) {
  const enabled = (opts?.enabled ?? true) && !!eventId && !!disciplineId;
  const key = useMemo(
    () => ["events", eventId ?? "", "disciplines", disciplineId ?? ""],
    [eventId, disciplineId],
  );

  return useRequestQuery<EditDisciplineDetail | null>(
    key,
    {
      endpoint:
        eventId && disciplineId
          ? DISCIPLINE_ENDPOINTS.GET_BY_ID(eventId, disciplineId)
          : "",
      method: "GET",
    },
    {
      enabled,
      staleTime: 1000 * 60 * 2,
      select: (raw) => {
        if (raw && typeof raw === "object" && "data" in raw) {
          return (raw as { data: EditDisciplineDetail | null }).data ?? null;
        }
        return (raw as EditDisciplineDetail | null) ?? null;
      },
    },
  );
}

export default useGetEventDisciplineById;
