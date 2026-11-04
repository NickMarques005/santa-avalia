import { useQuery, keepPreviousData, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { PUBLIC_EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { usePublicQueryScope } from "@/shared/hooks/api/usePublicQueryScope";
import { shouldRetryPublicRequest } from "@/shared/utils/server/publicRequestError";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { PublicDisciplineItem } from "@/features/events/types/event.public.types";
import { publicEventKeys } from "./publicEvent.keys";

export interface UsePublicEventDisciplinesParams {
  slug: string | null | undefined;
  page?: number;
  limit?: number;
  // A aba busca só quando é aberta (lazy): passe `enabled` conforme a aba ativa.
  enabled?: boolean;
}

// GET public/events/:slug/disciplines — aba "Disciplinas" (a API devolve `[]` se o evento escondeu as disciplinas).
export function usePublicEventDisciplines({
  slug,
  page = 1,
  limit = 50,
  enabled = true,
}: UsePublicEventDisciplinesParams): UseQueryResult<PaginatedResult<PublicDisciplineItem>, Error> {
  const { viewer, ready } = usePublicQueryScope();

  const key = publicEventKeys.disciplines(slug ?? "", { page, limit }, viewer);

  return useQuery<PaginatedResult<PublicDisciplineItem>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<PublicDisciplineItem>({
        endpoint: PUBLIC_EVENT_ENDPOINTS.DISCIPLINES(slug ?? ""),
        query: { page, limit },
      }),
    placeholderData: keepPreviousData,
    enabled: ready && !!slug && enabled,
    staleTime: 1000 * 60 * 2,
    retry: shouldRetryPublicRequest,
  });
}

export default usePublicEventDisciplines;
