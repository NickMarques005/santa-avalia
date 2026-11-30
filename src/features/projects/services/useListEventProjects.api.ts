import { useQuery, keepPreviousData, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { PROJECT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";
import type { ProjectSortValue } from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditProjectResourcePage/hooks/useEventProjectControls";

// Total de projetos em atenção do evento (independe dos filtros)
export interface EventProjectsMeta {
  counts?: { attention: number };
}

export interface UseListEventProjectsParams {
  eventId: string | null;
  page?: number;
  limit?: number;
  search?: string;
  // "Publicado"/"Rascunho" — independente de `scheduled` (ver abaixo).
  isPublished?: boolean;
  // "Agendado" de verdade (Project.isScheduled) — publicado + sessão
  // designada.
  scheduled?: boolean;
  disciplineId?: string;
  sort?: ProjectSortValue;
  // Busca compacta por ids específicos (ex: projetos vinculados a um form
  // via FormAssignment) — dispensa page/limit normais, backend devolve
  // todos os matches numa página só. Pedido em
  // progress/RDN-3E-form-linked-projects-endpoint.md §3, ainda não
  // implementado no servidor.
  ids?: string[];
  // "Em atenção" — filtro real do backend (sem vínculo, form vinculado não publicado, restrito sem avaliador)
  needsAttention?: boolean;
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
  needsAttention,
  enabled = true,
}: UseListEventProjectsParams): UseQueryResult<PaginatedResult<EditProjectItem, EventProjectsMeta>, Error> {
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
      needsAttention: needsAttention ?? null,
    },
  ] as const;

  return useQuery<PaginatedResult<EditProjectItem, EventProjectsMeta>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<EditProjectItem, EventProjectsMeta>({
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
          needsAttention: needsAttention || undefined,
        },
      }),
    placeholderData: keepPreviousData,
    enabled: !!eventId && enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}

export default useListEventProjects;
