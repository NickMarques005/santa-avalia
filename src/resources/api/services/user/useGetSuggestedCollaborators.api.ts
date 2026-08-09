import { useInfiniteQuery } from "@tanstack/react-query";
import { USER_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { AppUser } from "@/features/user/types/user.types";
import { PaginatedResult } from "@/shared/types/api/pagination.types";
import { fetchPagination } from "@/resources/api/FetchPagination";

export function useGetSuggestedCollaborators({
  search = "",
  limit = 10,
  enabled = true,
}: {
  search?: string;
  limit?: number;
  enabled?: boolean;
}) {
  return useInfiniteQuery<PaginatedResult<AppUser>, Error>({
    queryKey: ["suggested-collaborators"],
    queryFn: async ({ pageParam = 1 }) => {
      return fetchPagination<AppUser>({
        endpoint: USER_ENDPOINTS.GET_SUGGESTED_COLLABORATORS,
        query: {
          page: pageParam,
          limit,
          search,
        },
      });
    },
    getNextPageParam: (lastPage) => lastPage.nextPage,
    initialPageParam: 1,
    enabled,
    staleTime: 1000 * 60 * 2, // 2min
    retry: 2,
  });
}
