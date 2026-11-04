import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { usePublicQueryScope } from "@/shared/hooks/api/usePublicQueryScope";
import { USER_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { AppUser } from "@/features/user/types/user.types";
import type { Response } from "@/shared/types/api/response.types";

// GET user/collaborators/recent — lista PÚBLICA: quem entrou há pouco em eventos públicos (máx. 30). Para quem está
// logado o servidor só tira a própria pessoa, então o viewer entra na key (o cache não mistura anônimo e logado).
export function useGetRecentCollaborators({ enabled = true }: { enabled?: boolean } = {}) {
  const { viewer, ready } = usePublicQueryScope();
  return useRequestQuery<Response<AppUser[]>, AppUser[]>(
    ["recent-collaborators", viewer],
    { endpoint: USER_ENDPOINTS.GET_RECENT_COLLABORATORS },
    {
      enabled: enabled && ready,
      staleTime: 1000 * 60 * 2,
      select: (res) => res.data ?? [],
    },
  );
}

export default useGetRecentCollaborators;
