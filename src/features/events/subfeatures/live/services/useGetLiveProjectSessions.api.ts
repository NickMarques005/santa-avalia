import type { UseQueryResult } from "@tanstack/react-query";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { LiveEvaluationGroupsData } from "./useGetLiveEvaluationGroups.api";
import { liveEventKey } from "./useGetLiveEvent.api";

export type LiveProjectSessionsQueryData = Response<LiveEvaluationGroupsData>;

export const liveProjectSessionsKey = (eventId: string, projectId: string) =>
  [...liveEventKey(eventId), "projects", projectId, "sessions"] as const;

export interface UseGetLiveProjectSessionsParams {
  eventId: string | null | undefined;
  projectId: string | null | undefined;
  enabled?: boolean;
}

// Mesmo formato dos grupos de avaliação, restrito a um projeto
// (`GET events/:id/live/projects/:projectId/sessions`).
export function useGetLiveProjectSessions({
  eventId,
  projectId,
  enabled = true,
}: UseGetLiveProjectSessionsParams): UseQueryResult<LiveProjectSessionsQueryData, Error> {
  return useRequestQuery<LiveProjectSessionsQueryData>(
    [...liveProjectSessionsKey(eventId ?? "", projectId ?? "")],
    { endpoint: EVENT_ENDPOINTS.LIVE_PROJECT_SESSIONS(eventId ?? "", projectId ?? "") },
    { enabled: !!eventId && !!projectId && enabled },
  );
}

export default useGetLiveProjectSessions;
