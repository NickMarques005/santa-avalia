import { useQuery, keepPreviousData, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { PUBLIC_EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { usePublicQueryScope } from "@/shared/hooks/api/usePublicQueryScope";
import { shouldRetryPublicRequest } from "@/shared/utils/server/publicRequestError";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { PublicPerson } from "@/features/events/types/event.public.types";
import { publicEventKeys } from "./publicEvent.keys";

export interface UsePublicEventCollaboratorsParams {
  slug: string | null | undefined;
  page?: number;
  limit?: number;
  // A aba busca só quando é aberta (lazy): passe `enabled` conforme a aba ativa.
  enabled?: boolean;
}

// GET public/events/:slug/collaborators — aba "Colaboradores" (a API devolve `[]` se o evento escondeu os membros).
export function usePublicEventCollaborators({
  slug,
  page = 1,
  limit = 50,
  enabled = true,
}: UsePublicEventCollaboratorsParams): UseQueryResult<PaginatedResult<PublicPerson>, Error> {
  const { viewer, ready } = usePublicQueryScope();

  return useQuery<PaginatedResult<PublicPerson>, Error>({
    queryKey: publicEventKeys.collaborators(slug ?? "", { page, limit }, viewer),
    queryFn: () =>
      fetchPagination<PublicPerson>({
        endpoint: PUBLIC_EVENT_ENDPOINTS.COLLABORATORS(slug ?? ""),
        query: { page, limit },
      }),
    placeholderData: keepPreviousData,
    enabled: ready && !!slug && enabled,
    staleTime: 1000 * 60 * 2,
    retry: shouldRetryPublicRequest,
  });
}

export default usePublicEventCollaborators;
