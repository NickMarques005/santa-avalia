import { useQuery, keepPreviousData, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { RESOURCE_OVERVIEW_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";
import type { EditDisciplineItem } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";
import type { EditFormItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import type { EvaluationApiListItem } from "@/features/evaluations/types/evaluation.item.types";
import type { ReportItem } from "@/shared/types/report/report.types";
import type { ResourceTypeFilterValue } from "../constants/resourceTypeFilter.options";
import type { ResourcesTableSortValue } from "../hooks/useEventResourcesControls";

// Entrada tagueada devolvida por GET events/:eventId/resources — o backend
// não projeta pro formato de exibição (ResourceOverviewItem), só devolve o
// item real de cada domínio (mesmo shape de useListEventProjects/
// useListEventDisciplines/useListEventForms) marcado com `kind` — a projeção
// pra exibição é feita no front (ver mapUnifiedResourceToOverviewItem.ts).
export type UnifiedResourceEntry =
  | { kind: "project"; item: EditProjectItem }
  | { kind: "discipline"; item: EditDisciplineItem }
  | { kind: "form"; item: EditFormItem }
  // Só vêm para quem pode geri-los (canManageEvaluations / canGenerateReports) — o backend omite os demais.
  | { kind: "evaluation"; item: EvaluationApiListItem }
  | { kind: "report"; item: ReportItem };

export interface UseListEventResourcesParams {
  eventId: string | null;
  page?: number;
  limit?: number;
  search?: string;
  kind?: ResourceTypeFilterValue;
  status?: string;
  sort?: ResourcesTableSortValue;
  enabled?: boolean;
}

// Listagem paginada unificada da Visão Geral — server-side de verdade
// (busca/tipo/status/ordenação + paginação), default de 25/página (ver
// RESOURCE_OVERVIEW_ENDPOINTS.LIST). `kind: "all"` faz o backend mesclar
// projeto/disciplina/formulário (e avaliação/relatório, quando o usuário pode geri-los)
// numa janela combinada.
export function useListEventResources({
  eventId,
  page = 1,
  limit = 25,
  search,
  kind,
  status,
  sort,
  enabled = true,
}: UseListEventResourcesParams): UseQueryResult<PaginatedResult<UnifiedResourceEntry>, Error> {
  const key = [
    "events",
    eventId ?? "",
    "resources",
    {
      page,
      limit,
      search: search ?? null,
      kind: kind ?? null,
      status: status ?? null,
      sort: sort ?? null,
    },
  ] as const;

  return useQuery<PaginatedResult<UnifiedResourceEntry>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<UnifiedResourceEntry>({
        endpoint: RESOURCE_OVERVIEW_ENDPOINTS.LIST(eventId ?? ""),
        query: {
          page,
          limit,
          search: search || undefined,
          kind: kind && kind !== "all" ? kind : undefined,
          status: status && status !== "all" ? status : undefined,
          sort,
        },
      }),
    placeholderData: keepPreviousData,
    enabled: !!eventId && enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}

export default useListEventResources;
