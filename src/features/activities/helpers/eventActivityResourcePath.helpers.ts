import { getCompleteResourcePath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import { CompleteCurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";
import type { EventActivity } from "@/features/activities/types/activity.types";

function fillId(template: string, id: string) {
  return template.replace(/:id/g, encodeURIComponent(id));
}

/**
 * Resolve o path de destino de "Abrir recurso" para uma EventActivity, dado
 * o evento a que ela pertence. Compartilhado entre
 * useEventActivityResourceNavigation (eventId vem da rota) e
 * useMyActivityResourceNavigation (eventId vem da própria activity, já que
 * o feed "minhas atividades" cruza vários eventos).
 */
export function resolveEventActivityResourcePath(
  eventId: string,
  activity: Pick<EventActivity, "scope" | "resources">,
): string | null {
  const { scope, resources } = activity;

  switch (scope) {
    case "event-info":
      return fillId(CompleteCurrentEventEditPaths.GENERAL, eventId);

    case "project":
      if (!resources?.projectId) return null;
      return `${getCompleteResourcePath(eventId, "PROJECTS")}?projectId=${resources.projectId}`;

    case "evaluation":
      if (resources?.evaluationId) {
        return `${getCompleteResourcePath(eventId, "EVALUATIONS")}?evaluationId=${resources.evaluationId}`;
      }
      if (resources?.disciplineId) {
        return `${getCompleteResourcePath(eventId, "DISCIPLINES")}?disciplineId=${resources.disciplineId}`;
      }
      return null;

    case "form":
    case "form-builder":
      if (!resources?.formId) return null;
      return `${getCompleteResourcePath(eventId, "FORMS")}?formId=${resources.formId}`;

    case "report":
      if (!resources?.reportId) return null;
      return `${getCompleteResourcePath(eventId, "REPORTS")}?reportId=${resources.reportId}`;

    case "manage-user":
      return fillId(CompleteCurrentEventEditPaths.MEMBERS, eventId);

    case "event-settings":
      return fillId(CompleteCurrentEventEditPaths.SETTINGS, eventId);

    case "task":
      return fillId(CompleteCurrentEventEditPaths.TASKS, eventId);

    case "resource":
      return getCompleteResourcePath(eventId, "OVERVIEW");

    // "default" nunca tem destino por definição — não representa um scope
    // real, é o fallback quando o tipo é desconhecido.
    case "default":
    default:
      return null;
  }
}
