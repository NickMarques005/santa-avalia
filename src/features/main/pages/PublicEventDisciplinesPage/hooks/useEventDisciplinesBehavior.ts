import { useCallback, useMemo } from "react";
import { DisciplineItem } from "@/features/disciplines/types/discipline.types";
import { usePublicEventDisciplines } from "@/features/events/services/public";
import { getPublicErrorKind } from "@/shared/utils/server/publicRequestError";

export const DISCIPLINES_PER_PAGE = 50;

export interface UseEventDisciplinesReturn {
  disciplines: DisciplineItem[];
  /** Total no servidor (pode ser maior que `disciplines.length` quando passa de uma página). */
  total: number;
  isLoading: boolean;
  isError: boolean;
  errorMessage: string | null;
  refetch: () => void;
}

/**
 * Disciplinas públicas de um evento (`GET /public/events/:slug/disciplines`). Fetch lazy: o hook só existe na
 * sub-rota "Disciplinas", então nada é buscado até o usuário abrir a aba. A API devolve `[]` quando o organizador
 * escondeu as disciplinas (a aba nem aparece nesse caso).
 */
export function useEventDisciplinesBehavior(slug: string | undefined, enabled = true): UseEventDisciplinesReturn {
  const query = usePublicEventDisciplines({ slug, page: 1, limit: DISCIPLINES_PER_PAGE, enabled });

  const disciplines = useMemo<DisciplineItem[]>(
    () =>
      (query.data?.data ?? []).map((discipline) => ({
        id: discipline.id,
        name: discipline.name,
        description: discipline.description ?? undefined,
        avatarUrl: discipline.avatarUrl ?? undefined,
      })),
    [query.data],
  );

  const { refetch: queryRefetch } = query;
  const refetch = useCallback(() => {
    void queryRefetch();
  }, [queryRefetch]);

  const isError = query.isError;

  return {
    disciplines,
    total: query.data?.total ?? disciplines.length,
    isLoading: query.isPending,
    isError,
    errorMessage: isError
      ? getPublicErrorKind(query.error) === "rate_limited"
        ? "Muitas requisições em pouco tempo. Aguarde alguns instantes."
        : "Não foi possível carregar as disciplinas."
      : null,
    refetch,
  };
}
