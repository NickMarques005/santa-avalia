import { useMemo } from "react";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { AcademicEvent } from "@/features/events/types/event.types";
import { useRequestQuery } from "@/resources/api/useRequestQuery";

export function useGetEventBySlug(
  slug?: string,
  opts?: { enabled?: boolean; initialData?: AcademicEvent | null }
) {
  const enabled = opts?.enabled ?? Boolean(slug);
  const key = useMemo(() => ["current-my-event", "slug", slug], [slug]);

  return useRequestQuery<AcademicEvent | null>(
    key,
    {
      endpoint: slug ? EVENT_ENDPOINTS.GET_EVENT_BY_SLUG(slug) : "",
      method: "GET",
    },
    {
      enabled,
      initialData: opts?.initialData ?? undefined,
      staleTime: 1000 * 60 * 1,
      // Se a API retorna { success, message, data }, aqui a gente extrai apenas o `data`.
      select: (raw) => {
        if (raw && typeof raw === "object" && "data" in raw) {
          // Se veio envelope, retorna só o data (pode ser null)
          return (raw as { data: AcademicEvent | null }).data ?? null;
        }
        // Se já veio o evento direto, retorna como está (ou null)
        return (raw as AcademicEvent | null) ?? null;
      },
    }
  );
}

export default useGetEventBySlug;