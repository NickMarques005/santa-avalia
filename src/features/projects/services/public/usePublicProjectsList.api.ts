import { useQuery, keepPreviousData, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { PUBLIC_PROJECT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { usePublicQueryScope } from "@/shared/hooks/api/usePublicQueryScope";
import { normalizePublicSearch, toPublicEventSlugsCsv } from "@/shared/utils/server/publicQuery";
import { shouldRetryPublicRequest } from "@/shared/utils/server/publicRequestError";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type {
  PublicProjectItem,
  PublicProjectListMeta,
} from "@/features/projects/types/project.public.types";
import type { ProjectSortType } from "@/features/projects/types/project-controls.types";
import { publicProjectKeys } from "./publicProject.keys";

export interface UsePublicProjectsListParams {
  page?: number;
  limit?: number;
  /** Nome, descrição e nome do evento (sem acento, no backend). */
  search?: string;
  /** Slugs dos eventos do filtro (a API aceita até 20). */
  eventSlugs?: readonly string[];
  /** Id da disciplina: só projetos que a têm (em eventos que exibem as disciplinas). */
  disciplineId?: string;
  /** `gradeDesc/gradeAsc` hoje caem em `dateDesc` no backend (`meta.sort` diz o que foi aplicado). */
  sort?: ProjectSortType;
  enabled?: boolean;
}

// GET public/projects — "Todos os projetos" e "recentes" da landing de projetos.
export function usePublicProjectsList({
  page = 1,
  limit = 20,
  search,
  eventSlugs,
  disciplineId,
  sort,
  enabled = true,
}: UsePublicProjectsListParams = {}): UseQueryResult<
  PaginatedResult<PublicProjectItem, PublicProjectListMeta>,
  Error
> {
  const { viewer, ready } = usePublicQueryScope();
  const normalizedSearch = normalizePublicSearch(search);
  // `fetchPagination` não repassa `arrayFormat`: o CSV vai pronto (e ordenado, para a key ser estável).
  const eventsCsv = toPublicEventSlugsCsv(eventSlugs);

  const key = publicProjectKeys.list(
    {
      page,
      limit,
      search: normalizedSearch ?? null,
      events: eventsCsv ?? null,
      discipline: disciplineId ?? null,
      sort: sort ?? null,
    },
    viewer,
  );

  return useQuery<PaginatedResult<PublicProjectItem, PublicProjectListMeta>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<PublicProjectItem, PublicProjectListMeta>({
        endpoint: PUBLIC_PROJECT_ENDPOINTS.LIST,
        query: {
          page,
          limit,
          search: normalizedSearch,
          events: eventsCsv,
          discipline: disciplineId,
          sort: sort ?? undefined,
        },
      }),
    placeholderData: keepPreviousData,
    enabled: ready && enabled,
    staleTime: 1000 * 60 * 2,
    retry: shouldRetryPublicRequest,
  });
}

export default usePublicProjectsList;
