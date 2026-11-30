import { useMemo } from "react";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useGetEventDisciplineById } from "@/features/disciplines/services/useGetEventDisciplineById.api";
import { useListEventProjects } from "@/features/projects/services/useListEventProjects.api";
import { EditDisciplineDetail, DisciplineProjectLink } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";

interface UseDisciplineDetailResult {
  discipline: EditDisciplineDetail | null;
  isLoading: boolean;
  isNotFound: boolean;
}

const LINKED_PROJECTS_LIMIT = 12;

// Resolve a disciplina pelo :disciplineId da rota via GET
// events/:eventId/disciplines/:id. linkedProjects vem de
// useListEventProjects filtrado por disciplineId (server-side, não busca o
// catálogo inteiro do evento) — depende do backend filtrar de verdade por
// esse param, ver progress/RDN-3D-linked-resources-compact-endpoints.md §1.
export function useDisciplineDetail(disciplineId?: string): UseDisciplineDetailResult {
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;

  const query = useGetEventDisciplineById(eventId, disciplineId);

  const linkedProjectsQuery = useListEventProjects({
    eventId,
    disciplineId,
    limit: LINKED_PROJECTS_LIMIT,
    enabled: !!eventId && !!disciplineId,
  });
  const linkedProjects = useMemo<DisciplineProjectLink[]>(
    () =>
      (linkedProjectsQuery.data?.data ?? []).map((p) => ({
        id: p.id,
        name: p.name,
        avatarUrl: p.avatarUrl,
        isScheduled: p.isScheduled,
        status: p.status,
        isPublished: p.isPublished,
        memberCount: p.groupMembers?.length,
        groupMembers: p.groupMembers,
        disciplineIds: p.disciplineIds,
      })),
    [linkedProjectsQuery.data],
  );

  const discipline = useMemo<EditDisciplineDetail | null>(() => {
    if (!query.data) return null;
    return {
      ...query.data,
      linkedProjects,
    };
  }, [query.data, linkedProjects]);

  return {
    discipline,
    isLoading: query.isLoading || linkedProjectsQuery.isLoading,
    isNotFound: query.isError,
  };
}

export default useDisciplineDetail;
