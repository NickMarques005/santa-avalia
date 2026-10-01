import type { UseQueryResult } from "@tanstack/react-query";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { Response } from "@/shared/types/api/response.types";
import type { LiveEventProjectItem } from "@/features/events/types/event.live.project.types";
import { liveEventKey } from "./useGetLiveEvent.api";

export type LiveProjectQueryData = Response<LiveEventProjectItem>;

export const liveProjectKey = (eventId: string, projectId: string) =>
  [...liveEventKey(eventId), "projects", projectId] as const;

export interface UseGetLiveProjectParams {
  eventId: string | null | undefined;
  projectId: string | null | undefined;
  enabled?: boolean;
}

// Um projeto do live com o agregado das avaliações (`GET events/:id/live/projects/:projectId`). 404 = não
// participa do live ou o usuário não o avalia — não adianta repetir a chamada.
export function useGetLiveProject({
  eventId,
  projectId,
  enabled = true,
}: UseGetLiveProjectParams): UseQueryResult<LiveProjectQueryData, Error> {
  return useRequestQuery<LiveProjectQueryData>(
    [...liveProjectKey(eventId ?? "", projectId ?? "")],
    { endpoint: EVENT_ENDPOINTS.LIVE_PROJECT(eventId ?? "", projectId ?? "") },
    {
      enabled: !!eventId && !!projectId && enabled,
      retry: (failureCount, error) =>
        !(error instanceof DefaultRequestError && (error.status === 404 || error.status === 403)) && failureCount < 2,
    },
  );
}

export default useGetLiveProject;
