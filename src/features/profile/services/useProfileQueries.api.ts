import { keepPreviousData, useQuery, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { USER_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { usePublicQueryScope } from "@/shared/hooks/api/usePublicQueryScope";
import { shouldRetryPublicRequest } from "@/shared/utils/server/publicRequestError";
import { unwrapEnvelope } from "@/features/activities/services/helpers/unwrapEnvelope.helper";
import {
  normalizeProfileDisciplines,
  normalizeProfileEvent,
  normalizeProfileMilestones,
  normalizeProfileStats,
} from "../helpers/profile.normalizers";
import type { Response } from "@/shared/types/api/response.types";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type {
  ProfileDisciplineItem,
  ProfileEventItem,
  ProfileMilestoneItem,
  ProfileStats,
  PublicProfile,
} from "../types/profile.types";
import { profileKeys } from "./profile.keys";

const STALE_TIME = 1000 * 60 * 2;

/** GET user/profile/:username — a resposta depende de quem pede (anônimo/logado/dono). */
export const useGetPublicProfile = (username?: string) => {
  const { viewer, ready } = usePublicQueryScope();
  return useRequestQuery<Response<PublicProfile>>(
    [...profileKeys.detail(username ?? "", viewer)],
    { endpoint: USER_ENDPOINTS.GET_PROFILE, method: "GET", pathParams: username },
    { enabled: ready && Boolean(username), retry: 1, refetchOnWindowFocus: false, staleTime: STALE_TIME },
  );
};

/**
 * GET user/profile/:username/stats — 403 se o perfil é privado para quem pede (o chamador nem deve pedir).
 * O `select` normaliza: campo ausente (backend defasado) vira default, nunca `undefined` na tela.
 */
export const useGetProfileStats = (username: string | undefined, enabled: boolean) => {
  const { viewer, ready } = usePublicQueryScope();
  return useRequestQuery<Response<ProfileStats>, ProfileStats>(
    [...profileKeys.stats(username ?? "", viewer)],
    { endpoint: USER_ENDPOINTS.GET_PROFILE_STATS(username ?? ""), method: "GET" },
    {
      enabled: ready && enabled && Boolean(username),
      retry: shouldRetryPublicRequest,
      refetchOnWindowFocus: false,
      staleTime: STALE_TIME,
      select: (raw) => normalizeProfileStats(unwrapEnvelope<unknown>(raw, {})),
    },
  );
};

export interface UseGetProfileEventsParams {
  username: string | undefined;
  page: number;
  limit: number;
  enabled: boolean;
}

/** GET user/profile/:username/events?page&limit — já ordenados (andamento → agendados → encerrados → cancelados). */
export const useGetProfileEvents = ({
  username,
  page,
  limit,
  enabled,
}: UseGetProfileEventsParams): UseQueryResult<PaginatedResult<ProfileEventItem>, Error> => {
  const { viewer, ready } = usePublicQueryScope();
  const params = { page, limit };

  return useQuery<PaginatedResult<ProfileEventItem>, Error>({
    queryKey: [...profileKeys.events(username ?? "", params, viewer)],
    queryFn: async () => {
      const result = await fetchPagination<ProfileEventItem>({
        endpoint: USER_ENDPOINTS.GET_PROFILE_EVENTS(username ?? ""),
        query: params,
      });
      return { ...result, data: result.data.map(normalizeProfileEvent) };
    },
    placeholderData: keepPreviousData,
    enabled: ready && enabled && Boolean(username),
    retry: shouldRetryPublicRequest,
    refetchOnWindowFocus: false,
    staleTime: STALE_TIME,
  });
};

/** GET user/profile/:username/disciplines — disciplinas em que a pessoa é responsável acadêmica. */
export const useGetProfileDisciplines = (username: string | undefined, enabled: boolean) => {
  const { viewer, ready } = usePublicQueryScope();
  return useRequestQuery<Response<ProfileDisciplineItem[]>, ProfileDisciplineItem[]>(
    [...profileKeys.disciplines(username ?? "", viewer)],
    { endpoint: USER_ENDPOINTS.GET_PROFILE_DISCIPLINES(username ?? ""), method: "GET" },
    {
      enabled: ready && enabled && Boolean(username),
      retry: shouldRetryPublicRequest,
      refetchOnWindowFocus: false,
      staleTime: STALE_TIME,
      select: (raw) => normalizeProfileDisciplines(unwrapEnvelope<unknown>(raw, [])),
    },
  );
};

/** GET user/profile/:username/milestones — marcos recentes da participação (até 10). */
export const useGetProfileMilestones = (username: string | undefined, enabled: boolean) => {
  const { viewer, ready } = usePublicQueryScope();
  return useRequestQuery<Response<ProfileMilestoneItem[]>, ProfileMilestoneItem[]>(
    [...profileKeys.milestones(username ?? "", viewer)],
    { endpoint: USER_ENDPOINTS.GET_PROFILE_MILESTONES(username ?? ""), method: "GET" },
    {
      enabled: ready && enabled && Boolean(username),
      retry: shouldRetryPublicRequest,
      refetchOnWindowFocus: false,
      staleTime: STALE_TIME,
      select: (raw) => normalizeProfileMilestones(unwrapEnvelope<unknown>(raw, [])),
    },
  );
};
