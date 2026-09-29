import { useQuery, keepPreviousData, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { TEMPLATE_DISCIPLINE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";
import type { TemplateSortType } from "@/features/templates/constants/templateSortDropdown.options";
import type { TemplateOwnershipFilter } from "@/features/templates/types/template-ownership.types";

export interface TemplateDisciplinesListMeta {
  counts: { all: number; mine: number };
}

export interface UseListTemplateDisciplinesParams {
  page?: number;
  limit?: number;
  search?: string;
  sort?: TemplateSortType;
  ownership?: TemplateOwnershipFilter;
  includeArchived?: boolean;
  includeDeleted?: boolean;
  enabled?: boolean;
}

// Listagem paginada de GET templates/disciplines com filtro/sort/scope de
// verdade (tratados pelo backend) — usada pela tabela real de
// DisciplineTemplatesPage. Diferente de useGetTemplateDisciplines (infinite
// query, sem sort/ownership) que continua servindo o picker de templates e o
// card de "Templates Sugeridos" — não mexer nesse hook, tem consumidores
// próprios que dependem do shape de infinite query.
export function useListTemplateDisciplines({
  page = 1,
  limit = 20,
  search,
  sort,
  ownership,
  includeArchived,
  includeDeleted,
  enabled = true,
}: UseListTemplateDisciplinesParams = {}): UseQueryResult<
  PaginatedResult<TemplateDiscipline, TemplateDisciplinesListMeta>,
  Error
> {
  const key = [
    "template-disciplines",
    "list",
    {
      page,
      limit,
      search: search ?? null,
      sort: sort ?? null,
      ownership: ownership ?? null,
      includeArchived: includeArchived ?? null,
      includeDeleted: includeDeleted ?? null,
    },
  ] as const;

  return useQuery<PaginatedResult<TemplateDiscipline, TemplateDisciplinesListMeta>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<TemplateDiscipline, TemplateDisciplinesListMeta>({
        endpoint: TEMPLATE_DISCIPLINE_ENDPOINTS.LIST,
        query: {
          page,
          limit,
          search: search || undefined,
          sort,
          ownership: ownership && ownership !== "all" ? ownership : undefined,
          includeArchived,
          includeDeleted,
        },
      }),
    placeholderData: keepPreviousData,
    enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}

export default useListTemplateDisciplines;
