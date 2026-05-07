import { useEffect, useState, useCallback, useMemo } from "react";
import { PublicProjectItemData } from "@/shared/types/features/project/project.item.types";
import { useSearchParam } from "@/shared/hooks/params/useSearchParam";
import { numberParam } from "@/shared/lib/params/search-params.serializers";
import { MAIN_LAYOUT_SCROLL_ID } from "@/shared/constants/layout/scroll.constants";
import { mockFetchProjectsByEvent } from "@/shared/mocks/publicEventProjectsMockData";

export const PROJECTS_PER_PAGE = 12;

const pageParam = numberParam(1);

export interface UseEventProjectsReturn {
  /** Todos os projetos carregados */
  projects: PublicProjectItemData[];
  /** Projetos da página atual */
  paginatedProjects: PublicProjectItemData[];
  isLoading: boolean;
  isError: boolean;
  errorMessage: string | null;
  refetch: () => void;
  // paginação
  currentPage: number;
  totalPages: number;
  handlePageChange: (page: number) => void;
}

/**
 * Busca os projetos de um evento e expõe paginação derivada da URL (?page=N).
 *
 * Estratégia: fetch lazy ao montar a sub-rota de projetos.
 * O contexto do evento só carrega metadados; projetos são buscados apenas
 * quando o usuário navega para essa aba — mantendo o carregamento inicial leve.
 *
 * Migração para API real: substituir `mockFetchProjectsByEvent` pela chamada
 * ao endpoint `GET /events/:eventId/projects?page=N&limit=PROJECTS_PER_PAGE`.
 * Com React Query: `useQuery(['event-projects', eventId, page], ...)`.
 * Com paginação server-side: usar `currentPage` diretamente como param da query.
 */
export function useEventProjectsBehavior (
  eventId: string | undefined,
  itemsPerPage = PROJECTS_PER_PAGE
): UseEventProjectsReturn {
  const [projects, setProjects] = useState<PublicProjectItemData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Paginação via URL — ?page=N
  const [currentPage, setPage] = useSearchParam("page", pageParam);

  const fetchProjects = useCallback(async () => {
    if (!eventId) return;

    setIsLoading(true);
    setIsError(false);
    setErrorMessage(null);

    try {
      const data = await mockFetchProjectsByEvent(eventId);
      setProjects(data);
    } catch (err) {
      setIsError(true);
      setErrorMessage(
        err instanceof Error ? err.message : "Erro ao carregar projetos."
      );
    } finally {
      setIsLoading(false);
    }
  }, [eventId]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  // Reset para página 1 quando o eventId mudar
  useEffect(() => {
    setPage(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eventId]);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(projects.length / itemsPerPage)),
    [projects.length, itemsPerPage]
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedProjects = useMemo(() => {
    const start = (safePage - 1) * itemsPerPage;
    return projects.slice(start, start + itemsPerPage);
  }, [projects, safePage, itemsPerPage]);

  const handlePageChange = (page: number) => {
    setPage(page);
    document
      .getElementById(MAIN_LAYOUT_SCROLL_ID)
      ?.scrollTo({ top: 0, behavior: "smooth" });
  };

  return {
    projects,
    paginatedProjects,
    isLoading,
    isError,
    errorMessage,
    refetch: fetchProjects,
    currentPage: safePage,
    totalPages,
    handlePageChange,
  };
}