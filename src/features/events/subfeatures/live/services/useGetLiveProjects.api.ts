import { useInfiniteQuery, type InfiniteData, type UseInfiniteQueryResult } from "@tanstack/react-query";
import { makeRequest } from "@/resources/api/MakeRequest";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type {
  LiveEventProjectsPage,
  LiveEventProjectsQuery,
} from "@/features/events/types/event.live.project.types";
import { liveEventKey } from "./useGetLiveEvent.api";

export const LIVE_PROJECTS_PAGE_SIZE = 12;

// Sob `liveEventKey` (posição 3 = "projects") para o socket poder invalidar junto com as demais listagens
// do live. Os filtros entram na chave: trocar qualquer um refaz a listagem desde a página 1.
export const liveProjectsKey = (eventId: string, query: LiveEventProjectsQuery) =>
  [...liveEventKey(eventId), "projects", query] as const;

export async function fetchLiveProjectsPage(
  eventId: string,
  query: LiveEventProjectsQuery,
  page: number,
): Promise<LiveEventProjectsPage> {
  const response = await makeRequest<Response<LiveEventProjectsPage>>({
    endpoint: EVENT_ENDPOINTS.LIVE_PROJECTS(eventId),
    queryParams: {
      scope: query.scope,
      sort: query.sort,
      search: query.search || undefined,
      disciplineId: query.disciplineId,
      sessionId: query.sessionIds,
      projectId: query.projectIds,
      state: query.state,
      page,
      pageSize: LIVE_PROJECTS_PAGE_SIZE,
    },
  });
  if (!response.data) throw new Error(response.error ?? response.message ?? "Não foi possível carregar os projetos.");
  return response.data;
}

export interface UseGetLiveProjectsParams {
  eventId: string | null | undefined;
  query: LiveEventProjectsQuery;
  enabled?: boolean;
}

// Aba "Projetos" do live (`GET events/:id/live/projects`): filtros, ordenação e paginação resolvidos no
// backend. Cada página traz também `summary` e `facets` do escopo (Meus/Todos), não dos filtros refinados.
export function useGetLiveProjects({
  eventId,
  query,
  enabled = true,
}: UseGetLiveProjectsParams): UseInfiniteQueryResult<InfiniteData<LiveEventProjectsPage>, Error> {
  return useInfiniteQuery<LiveEventProjectsPage, Error, InfiniteData<LiveEventProjectsPage>, readonly unknown[], number>({
    queryKey: liveProjectsKey(eventId ?? "", query),
    queryFn: ({ pageParam }) => fetchLiveProjectsPage(eventId as string, query, pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      const loaded = allPages.reduce((sum, page) => sum + page.items.length, 0);
      return loaded < lastPage.total ? allPages.length + 1 : undefined;
    },
    enabled: !!eventId && enabled,
  });
}

export default useGetLiveProjects;
