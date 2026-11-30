import { useQuery, keepPreviousData, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { DISCIPLINE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { EditDisciplineItem } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";
import type { DisciplineTypeFilterValue } from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditDisciplineResourcePage/constants/disciplineTypeFilter.options";
import type { DisciplineLinkageFilterValue } from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditDisciplineResourcePage/constants/disciplineLinkageFilter.options";
import type { DisciplineSortValue } from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditDisciplineResourcePage/constants/disciplineSorter.options";
import type { DisciplineAcademicResponsibleFilterValue } from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditDisciplineResourcePage/constants/disciplineAcademicResponsibleFilter.options";

export interface UseListEventDisciplinesParams {
  eventId: string | null;
  page?: number;
  limit?: number;
  search?: string;
  type?: DisciplineTypeFilterValue;
  linkage?: DisciplineLinkageFilterValue;
  academicResponsible?: DisciplineAcademicResponsibleFilterValue;
  sort?: DisciplineSortValue;
  // Busca compacta por ids específicos (ex: disciplinas vinculadas a um
  // projeto) — backend ignora paginação normal quando presente, ver
  // progress/RDN-3D-linked-resources-compact-endpoints.md §2.
  ids?: string[];
  enabled?: boolean;
}

// Listagem paginada de GET events/:id/disciplines (já vem com
// projectsCount/evaluatorsCount computados pelo backend). Filtro/sort de
// verdade (feitos pelo backend) — nada de reimplementar em JS no front.
export function useListEventDisciplines({
  eventId,
  page = 1,
  limit = 20,
  search,
  type,
  linkage,
  academicResponsible,
  sort,
  ids,
  enabled = true,
}: UseListEventDisciplinesParams): UseQueryResult<PaginatedResult<EditDisciplineItem>, Error> {
  const idsKey = ids && ids.length > 0 ? [...ids].sort().join(",") : null;

  const key = [
    "events",
    eventId ?? "",
    "disciplines",
    {
      page,
      limit,
      search: search ?? null,
      type: type ?? null,
      linkage: linkage ?? null,
      academicResponsible: academicResponsible ?? null,
      sort: sort ?? null,
      ids: idsKey,
    },
  ] as const;

  return useQuery<PaginatedResult<EditDisciplineItem>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<EditDisciplineItem>({
        endpoint: DISCIPLINE_ENDPOINTS.LIST(eventId ?? ""),
        query: {
          page,
          limit,
          search: search || undefined,
          type: type && type !== "all" ? type : undefined,
          linkage: linkage && linkage !== "all" ? linkage : undefined,
          academicResponsible:
            academicResponsible && academicResponsible !== "all"
              ? academicResponsible
              : undefined,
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

export default useListEventDisciplines;
