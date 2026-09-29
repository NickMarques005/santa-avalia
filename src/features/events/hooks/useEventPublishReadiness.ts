import { useMemo } from "react";
import { useListEventProjects } from "@/features/projects/services/useListEventProjects.api";
import { useListAllEventFormAssignments } from "@/features/form/services/form-assignment/useListAllEventFormAssignments";
import { useListEventForms } from "@/features/form/services/useListEventForms.api";
import {
  computeEventPublishReadiness,
  EventPublishReadiness,
  EventProjectPublishSummary,
} from "@/features/events/helpers/computeEventPublishReadiness.helper";
import type { EditFormItem } from "@/features/events/types/edit/resource/resource-overview.types";

export interface UseEventPublishReadinessParams {
  eventId: string | null;
  sessionMode: "assigned" | "free";
  enabled?: boolean;
}

// Mesmo "cheat" de useProjectAttentionItems/useLinkProjectFormsBehavior:
// limit alto o bastante pra cobrir a maioria dos eventos numa página só, em
// vez de paginar de verdade — aceitável aqui porque é só um gate de UX
// (client-side, nunca fonte de verdade), não uma listagem navegável.
const PROJECTS_LIMIT = 500;

export function useEventPublishReadiness({
  eventId,
  sessionMode,
  enabled = true,
}: UseEventPublishReadinessParams): EventPublishReadiness & { isLoading: boolean } {
  const projectsQuery = useListEventProjects({
    eventId,
    limit: PROJECTS_LIMIT,
    enabled: enabled && !!eventId,
  });
  const assignmentsQuery = useListAllEventFormAssignments(eventId, {
    enabled: enabled && !!eventId,
  });
  const formsQuery = useListEventForms({ eventId, limit: 200, enabled: enabled && !!eventId });

  const projects = useMemo<EventProjectPublishSummary[]>(() => {
    const items = projectsQuery.data?.data ?? [];
    return items.map((p) => ({
      id: p.id,
      name: p.name,
      hasAnyAssignment: (p.formIds?.length ?? 0) > 0,
      isPublished: p.isPublished,
    }));
  }, [projectsQuery.data]);

  const assignments = useMemo(() => assignmentsQuery.data ?? [], [assignmentsQuery.data]);

  const formStatusById = useMemo(() => {
    const map = new Map<string, EditFormItem["status"]>();
    (formsQuery.data?.data ?? []).forEach((f) => map.set(f.id, f.status));
    return map;
  }, [formsQuery.data]);

  const readiness = useMemo(
    () => computeEventPublishReadiness(projects, assignments, formStatusById, sessionMode),
    [projects, assignments, formStatusById, sessionMode],
  );

  return {
    ...readiness,
    isLoading: projectsQuery.isLoading || assignmentsQuery.isLoading || formsQuery.isLoading,
  };
}

export default useEventPublishReadiness;
