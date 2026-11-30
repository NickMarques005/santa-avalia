import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { FORM_ASSIGNMENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

const PAGE_LIMIT = 100;

// Hook de comportamento (não API crua) — agrega todas as páginas de GET
// events/:eventId/form-assignments num array plano. A sidebar de
// designação pode usar useListEventFormAssignments paginado/com busca
// server-side diretamente, mas os 2 banners de alerta e a checagem de
// conflito de drag (useSessionsPageData) precisam do conjunto completo em
// memória de uma vez — é o "pool" de itens designáveis do evento, não uma
// lista de "colunas" (diferente das sessões, que são paginadas de verdade
// em useListEventSessions.api.ts). Volume pequeno por evento, mesmo
// raciocínio de progress/RDN-3H-event-sessions.md §6.
async function fetchAllEventFormAssignments(
  eventId: string,
): Promise<SessionFormAssignmentItem[]> {
  const all: SessionFormAssignmentItem[] = [];
  let page = 1;
  while (true) {
    const result = await fetchPagination<SessionFormAssignmentItem>({
      endpoint: FORM_ASSIGNMENT_ENDPOINTS.LIST_BY_EVENT(eventId),
      query: { page, limit: PAGE_LIMIT },
    });
    if (!Array.isArray(result.data)) {
      console.error(
        "[useListAllEventFormAssignments] resposta inesperada do backend — result.data não é array:",
        result,
      );
      throw new Error("Resposta inesperada do servidor ao listar designações.");
    }
    all.push(...result.data);
    if (!result.hasMore) break;
    page = result.nextPage ?? page + 1;
  }
  return all;
}

export function useListAllEventFormAssignments(
  eventId: string | null,
  opts?: { enabled?: boolean },
): UseQueryResult<SessionFormAssignmentItem[], Error> {
  return useQuery<SessionFormAssignmentItem[], Error>({
    queryKey: ["events", eventId ?? "", "form-assignments", "all"],
    queryFn: () => fetchAllEventFormAssignments(eventId ?? ""),
    enabled: !!eventId && (opts?.enabled ?? true),
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}

export default useListAllEventFormAssignments;
