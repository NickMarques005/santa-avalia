import { useMemo } from "react";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { AcademicEvent } from "@/features/events/types/event.types";
import { useRequestQuery } from "@/resources/api/useRequestQuery";

export function useGetEventById(id?: string, opts?: { enabled?: boolean; initialData?: AcademicEvent | null }) {
  const enabled = opts?.enabled ?? Boolean(id);

  const key = useMemo(() => ["current-my-event", id], [id]);

  return useRequestQuery<AcademicEvent | null>(
    key,
    {
      endpoint: id ? EVENT_ENDPOINTS.GET_EVENT_BY_ID(id) : "",
      method: "GET",
    },
    {
      enabled,
      initialData: opts?.initialData ?? undefined,
      staleTime: 1000 * 60 * 1, // 1min
    }
  );
}