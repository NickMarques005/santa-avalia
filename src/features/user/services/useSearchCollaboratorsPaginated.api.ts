import { useQuery, keepPreviousData, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { USER_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { AppUser } from "@/features/user/types/user.types";

export interface UseSearchCollaboratorsPaginatedParams {
  search?: string;
  page?: number;
  limit?: number;
  enabled?: boolean;
  // Ids de usuários a excluir do resultado — usado pra tirar da busca quem
  // já é membro do evento em questão (ver AddEventMembersFloatingPanel),
  // não faz sentido sugerir re-adicionar quem já participa.
  excludeUserIds?: string[];
}

// Mesmo endpoint de useGetCollaborators.api.ts, mas com paginação padrão
// (page/limit) em vez de infinite query — usado no painel de Adicionar
// Membros, que pediu paginação com controles, não scroll infinito.
export function useSearchCollaboratorsPaginated({
  search = "",
  page = 1,
  limit = 10,
  enabled = true,
  excludeUserIds,
}: UseSearchCollaboratorsPaginatedParams): UseQueryResult<PaginatedResult<AppUser>, Error> {
  const excludeUserIdsParam = excludeUserIds?.length
    ? excludeUserIds.join(",")
    : undefined;

  return useQuery<PaginatedResult<AppUser>, Error>({
    queryKey: ["collaborators", "paginated", { search, page, limit, excludeUserIdsParam }],
    queryFn: () =>
      fetchPagination<AppUser>({
        endpoint: USER_ENDPOINTS.GET_COLLABORATORS,
        query: { page, limit, search: search || undefined, excludeUserIds: excludeUserIdsParam },
      }),
    placeholderData: keepPreviousData,
    enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}

export default useSearchCollaboratorsPaginated;
