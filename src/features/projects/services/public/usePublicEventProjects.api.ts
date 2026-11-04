import { useQuery, keepPreviousData, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { PUBLIC_EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { usePublicQueryScope } from "@/shared/hooks/api/usePublicQueryScope";
import { normalizePublicSearch } from "@/shared/utils/server/publicQuery";
import { shouldRetryPublicRequest } from "@/shared/utils/server/publicRequestError";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type {
  PublicProjectItem,
  PublicProjectListMeta,
} from "@/features/projects/types/project.public.types";
import type { ProjectSortType } from "@/features/projects/types/project-controls.types";
import { publicProjectKeys } from "./publicProject.keys";

export interface UsePublicEventProjectsParams {
  slug: string | null | undefined;
  page?: number;
  limit?: number;
  search?: string;
  sort?: ProjectSortType;
  // A aba busca só quando é aberta (lazy): passe `enabled` conforme a aba ativa.
  enabled?: boolean;
}

// GET public/events/:slug/projects — aba "Projetos" do detalhe do evento (a API devolve `[]` se o evento
// escondeu os projetos). Mesmo contrato da lista geral, sem o filtro `events`.
export function usePublicEventProjects({
  slug,
  page = 1,
  limit = 12,
  search,
  sort,
  enabled = true,
}: UsePublicEventProjectsParams): UseQueryResult<
  PaginatedResult<PublicProjectItem, PublicProjectListMeta>,
  Error
> {
  const { viewer, ready } = usePublicQueryScope();
  const normalizedSearch = normalizePublicSearch(search);

  const key = publicProjectKeys.ofEvent(
    slug ?? "",
    { page, limit, search: normalizedSearch ?? null, sort: sort ?? null },
    viewer,
  );

  return useQuery<PaginatedResult<PublicProjectItem, PublicProjectListMeta>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<PublicProjectItem, PublicProjectListMeta>({
        endpoint: PUBLIC_EVENT_ENDPOINTS.PROJECTS(slug ?? ""),
        query: { page, limit, search: normalizedSearch, sort: sort ?? undefined },
      }),
    placeholderData: keepPreviousData,
    enabled: ready && !!slug && enabled,
    staleTime: 1000 * 60 * 2,
    retry: shouldRetryPublicRequest,
  });
}

export default usePublicEventProjects;
