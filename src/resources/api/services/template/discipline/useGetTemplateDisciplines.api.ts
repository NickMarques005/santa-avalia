import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { TEMPLATE_DISCIPLINE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { PaginatedResult } from "@/shared/types/api/pagination.types";
import { TemplateDiscipline } from "@/shared/types/features/template/template-discipline.types";

export function useGetTemplateDisciplines({
  search = "",
  limit = 20,
  templateType,
  tags,
  includeArchived = false,
  includeDeleted = false,
  enabled = true,
}: {
  search?: string;
  limit?: number;
  templateType?: string;
  tags?: string[]; // opcional
  includeArchived?: boolean;
  includeDeleted?: boolean;
  enabled?: boolean;
}) {
  return useInfiniteQuery<PaginatedResult<TemplateDiscipline>, Error>({
    queryKey: [
      "template-disciplines",
      { search, limit, templateType, tags, includeArchived, includeDeleted },
    ],
    queryFn: async ({ pageParam = 1 }) => {
      return fetchPagination<TemplateDiscipline>({
        endpoint: TEMPLATE_DISCIPLINE_ENDPOINTS.LIST,
        query: {
          page: pageParam,
          limit,
          search,
          templateType,
          tags,
          includeArchived,
          includeDeleted,
        },
      });
    },
    getNextPageParam: (lastPage) => lastPage.nextPage,
    initialPageParam: 1,
    enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}
