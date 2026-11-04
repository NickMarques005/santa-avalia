import { useCallback } from "react";
import type { PublicPerson } from "@/features/events/types/event.public.types";
import { usePublicEventCollaborators } from "@/features/events/services/public";
import { getPublicErrorKind } from "@/shared/utils/server/publicRequestError";

export const COLLABORATORS_PER_PAGE = 50;

export interface UseEventCollaboratorsReturn {
  collaborators: PublicPerson[];
  /** Total no servidor (pode ser maior que `collaborators.length` quando passa de uma página). */
  total: number;
  isLoading: boolean;
  isError: boolean;
  errorMessage: string | null;
  refetch: () => void;
}

/**
 * Colaboradores públicos de um evento (`GET /public/events/:slug/collaborators`), organizadores primeiro. Fetch lazy:
 * o hook só existe na sub-rota "Colaboradores". A API devolve `[]` quando o organizador escondeu os membros (a aba
 * nem aparece nesse caso).
 */
export function useEventCollaboratorsBehavior(slug: string | undefined, enabled = true): UseEventCollaboratorsReturn {
  const query = usePublicEventCollaborators({ slug, page: 1, limit: COLLABORATORS_PER_PAGE, enabled });

  const { refetch: queryRefetch } = query;
  const refetch = useCallback(() => {
    void queryRefetch();
  }, [queryRefetch]);

  const collaborators = query.data?.data ?? [];
  return {
    collaborators,
    total: query.data?.total ?? collaborators.length,
    isLoading: query.isPending,
    isError: query.isError,
    errorMessage: query.isError
      ? getPublicErrorKind(query.error) === "rate_limited"
        ? "Muitas requisições em pouco tempo. Aguarde alguns instantes."
        : "Não foi possível carregar os colaboradores."
      : null,
    refetch,
  };
}
