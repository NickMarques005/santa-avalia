import { useQuery, keepPreviousData, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { PROJECT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { EditProjectItem } from "@/features/events/types/edit/project/edit-project.types";
import type { ProjectSortValue } from "@/features/events/pages/edit/EditEventResourcesPages/EditProjectResourcePage/hooks/useEventProjectControls";

export interface UseListEventProjectsParams {
  eventId: string | null;
  page?: number;
  limit?: number;
  search?: string;
  // "Publicado"/"Rascunho" — independente de `scheduled` (ver abaixo).
  isPublished?: boolean;
  // "Agendado" de verdade (Project.isScheduled) — publicado + sessão
  // designada. Substitui o antigo filtro por ProjectStatus (sempre
  // "scheduled" hoje, stub até Evaluations existir — RDN-3C §3.2).
  scheduled?: boolean;
  disciplineId?: string;
  sort?: ProjectSortValue;
  // Busca compacta por ids específicos (ex: projetos vinculados a um form
  // via FormAssignment) — dispensa page/limit normais, backend devolve
  // todos os matches numa página só. Pedido em
  // progress/RDN-3E-form-linked-projects-endpoint.md §3, ainda não
  // implementado no servidor.
  ids?: string[];
  enabled?: boolean;
}

// Listagem paginada de GET events/:id/projects — server-side de verdade
// (busca/status/disciplina/ordenação). Confirmar com o backend se os
// parâmetros além de page/limit já são suportados (ver
// progress/RDN-3C-projects-formassignment-backend-requests.md seção 5).
export function useListEventProjects({
  eventId,
  page = 1,
  limit = 20,
  search,
  isPublished,
  scheduled,
  disciplineId,
  sort,
  ids,
  enabled = true,
}: UseListEventProjectsParams): UseQueryResult<PaginatedResult<EditProjectItem>, Error> {
  const idsKey = ids && ids.length > 0 ? [...ids].sort().join(",") : null;
  const key = [
    "events",
    eventId ?? "",
    "projects",
    {
      page,
      limit,
      search: search ?? null,
      isPublished: isPublished ?? null,
      scheduled: scheduled ?? null,
      disciplineId: disciplineId ?? null,
      sort: sort ?? null,
      ids: idsKey,
    },
  ] as const;

  return useQuery<PaginatedResult<EditProjectItem>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<EditProjectItem>({
        endpoint: PROJECT_ENDPOINTS.LIST(eventId ?? ""),
        query: {
          page,
          limit,
          search: search || undefined,
          isPublished,
          scheduled,
          disciplineId: disciplineId && disciplineId !== "all" ? disciplineId : undefined,
          sort,
          ids: idsKey || undefined,
        },
      }),
    placeholderData: keepPreviousData,
    enabled: !!eventId && enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}

export default useListEventProjects;
