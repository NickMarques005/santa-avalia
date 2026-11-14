import { keepPreviousData } from "@tanstack/react-query";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { Response } from "@/shared/types/api/response.types";
import type {
  PostEventOverview,
  PostEventProjectsPage,
  PostEventProjectsQuery,
} from "@/features/events/types/event.postEvent.types";
import { liveEventKey } from "./useGetLiveEvent.api";

// Sob `liveEventKey`: publicar/retirar resultados e o socket do evento já invalidam essa raiz.
export const postEventKey = (eventId: string) => [...liveEventKey(eventId), "post-event"] as const;
export const postEventProjectsKey = (eventId: string, query: PostEventProjectsQuery) =>
  [...postEventKey(eventId), "projects", query] as const;

const noRetryOn403 = (failureCount: number, error: Error) =>
  !(error instanceof DefaultRequestError && error.status === 403) && failureCount < 2;

export function useGetPostEvent(eventId: string | null | undefined) {
  return useRequestQuery<Response<PostEventOverview>, PostEventOverview | null>(
    [...postEventKey(eventId ?? "")],
    { endpoint: EVENT_ENDPOINTS.POST_EVENT(eventId ?? "") },
    { enabled: !!eventId, select: (response) => response.data ?? null, retry: noRetryOn403 },
  );
}

// Tabela "Por projeto" — só para `permissions.canViewAlerts` (o backend responde 403 aos demais).
export function useGetPostEventProjects(eventId: string | null | undefined, query: PostEventProjectsQuery, enabled: boolean) {
  return useRequestQuery<Response<PostEventProjectsPage>, PostEventProjectsPage | null>(
    [...postEventProjectsKey(eventId ?? "", query)],
    {
      endpoint: EVENT_ENDPOINTS.POST_EVENT_PROJECTS(eventId ?? ""),
      queryParams: {
        search: query.search || undefined,
        coverage: query.coverage,
        sort: query.sort,
        page: query.page,
        pageSize: query.pageSize,
      },
    },
    {
      enabled: !!eventId && enabled,
      select: (response) => response.data ?? null,
      placeholderData: keepPreviousData,
      retry: noRetryOn403,
    },
  );
}
