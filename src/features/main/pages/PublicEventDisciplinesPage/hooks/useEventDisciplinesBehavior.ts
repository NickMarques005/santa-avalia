import { useEffect, useState, useCallback } from "react";
import { DisciplineItem } from "@/shared/types/features/discipline/discipline.types";
import { mockFetchDisciplinesByEvent } from "@/shared/mocks/publicEventDisciplinesMockData";

export interface UseEventDisciplinesReturn {
  disciplines: DisciplineItem[];
  isLoading: boolean;
  isError: boolean;
  errorMessage: string | null;
  refetch: () => void;
}

/**
 * Busca as disciplinas de um evento específico.
 *
 * Estratégia: fetch lazy ao montar a sub-rota — os dados não existem no
 * contexto do evento (que carrega apenas os metadados) e são buscados
 * somente quando o usuário navega para a aba de disciplinas.
 *
 * Em produção: substituir `mockFetchDisciplinesByEvent` pela chamada real
 * ao endpoint `GET /events/:eventId/disciplines`.
 * Com React Query bastaria `useQuery(['event-disciplines', eventId], ...)`.
 */
export function useEventDisciplinesBehavior(
  eventId: string | undefined
): UseEventDisciplinesReturn {
  const [disciplines, setDisciplines] = useState<DisciplineItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fetchDisciplines = useCallback(async () => {
    if (!eventId) return;

    setIsLoading(true);
    setIsError(false);
    setErrorMessage(null);

    try {
      const data = await mockFetchDisciplinesByEvent(eventId);
      setDisciplines(data);
    } catch (err) {
      setIsError(true);
      setErrorMessage(
        err instanceof Error ? err.message : "Erro ao carregar disciplinas."
      );
    } finally {
      setIsLoading(false);
    }
  }, [eventId]);

  useEffect(() => {
    fetchDisciplines();
  }, [fetchDisciplines]);

  return {
    disciplines,
    isLoading,
    isError,
    errorMessage,
    refetch: fetchDisciplines,
  };
}