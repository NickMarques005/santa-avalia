import { useQuery, keepPreviousData, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { TEMPLATE_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { FormTemplate } from "@/features/templates/types/template-form.types";
import type { TemplateSortType } from "@/features/templates/constants/templateSortDropdown.options";
import type { TemplateOwnershipFilter } from "@/features/templates/types/template-ownership.types";

export interface TemplateFormsListMeta {
  counts: { all: number; mine: number };
}

export interface UseListTemplateFormsParams {
  page?: number;
  limit?: number;
  search?: string;
  tags?: string[];
  sort?: TemplateSortType;
  ownership?: TemplateOwnershipFilter;
  includeArchived?: boolean;
  includeDeleted?: boolean;
  enabled?: boolean;
}

// Listagem paginada de GET templates/forms, com filtro/sort/scope de verdade
// tratados pelo backend — usada tanto pela biblioteca real de FormTemplates
// (FormTemplatesPage) quanto pelo card "Templates Sugeridos".
export function useListTemplateForms({
  page = 1,
  limit = 20,
  search,
  tags,
  sort,
  ownership,
  includeArchived,
  includeDeleted,
  enabled = true,
}: UseListTemplateFormsParams = {}): UseQueryResult<PaginatedResult<FormTemplate, TemplateFormsListMeta>, Error> {
  const key = [
    "template-forms",
    "list",
    {
      page,
      limit,
      search: search ?? null,
      tags: tags ?? null,
      sort: sort ?? null,
      ownership: ownership ?? null,
      includeArchived: includeArchived ?? null,
      includeDeleted: includeDeleted ?? null,
    },
  ] as const;

  return useQuery<PaginatedResult<FormTemplate, TemplateFormsListMeta>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<FormTemplate, TemplateFormsListMeta>({
        endpoint: TEMPLATE_FORM_ENDPOINTS.LIST,
        query: {
          page,
          limit,
          search: search || undefined,
          tags,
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

export default useListTemplateForms;
