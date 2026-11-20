import {
  buildDisciplineDetailPath,
  buildFormDetailPath,
  buildProjectDetailPath,
  getCompleteResourcePath,
} from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import { CompleteCurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";
import { getEventLivePath, getEventPostEventPath } from "@/shared/constants/paths/app/event/eventPaths";
import { CompleteEvaluationsPaths } from "@/features/evaluations/constants/evaluationPaths";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { CompleteSettingsPaths } from "@/shared/constants/paths/app/settings/settingsPaths";
import type { Activity, EventActivity } from "@/features/activities/types/activity.types";

function fillId(template: string, id: string) {
  return template.replace(/:id/g, encodeURIComponent(id));
}

/**
 * Destino de "Abrir recurso" de uma EventActivity: o detalhe do recurso quando ele ainda existe,
 * a listagem quando foi apagado, null quando não há para onde ir. Compartilhado entre o feed do
 * evento (eventId da rota) e Minhas Atividades (eventId da própria activity).
 */
export function resolveEventActivityResourcePath(
  eventId: string,
  activity: Pick<EventActivity, "kind" | "scope" | "resources">,
): string | null {
  const { kind, scope, resources } = activity;
  const deleted = kind.endsWith("-deleted");

  switch (scope) {
    case "event-info":
      if (kind === "event-deleted") return null;
      if (kind === "event-started" || kind === "event-extended") return getEventLivePath(eventId);
      if (kind === "event-completed" || kind.startsWith("event-results-")) return getEventPostEventPath(eventId);
      return fillId(CompleteCurrentEventEditPaths.GENERAL, eventId);

    case "project":
      if (!deleted && resources?.projectId) return buildProjectDetailPath(eventId, resources.projectId);
      return getCompleteResourcePath(eventId, "PROJECTS");

    case "discipline":
      if (!deleted && resources?.disciplineId) return buildDisciplineDetailPath(eventId, resources.disciplineId);
      return getCompleteResourcePath(eventId, "DISCIPLINES");

    case "evaluation":
      if (resources?.evaluationId) {
        return CompleteEvaluationsPaths.EVALUATION_DETAIL.replace(":evaluationId", resources.evaluationId);
      }
      return getCompleteResourcePath(eventId, "EVALUATIONS");

    case "form":
    case "form-builder": {
      const formId = resources?.formId ?? resources?.formBuilderId;
      if (!deleted && formId) return buildFormDetailPath(eventId, formId);
      return getCompleteResourcePath(eventId, "FORMS");
    }

    case "report":
      if (resources?.reportId) return `${CompleteDesktopPaths.LIBRARY_REPORTS}/${resources.reportId}`;
      return getCompleteResourcePath(eventId, "REPORTS");

    case "manage-user":
      return fillId(CompleteCurrentEventEditPaths.MEMBERS, eventId);

    case "event-settings":
      return fillId(CompleteCurrentEventEditPaths.SETTINGS, eventId);

    case "task": {
      const tasksPath = fillId(CompleteCurrentEventEditPaths.TASKS, eventId);
      // A página de tarefas abre a sidebar da tarefa a partir de ?taskId=.
      if (!deleted && resources?.taskId) return `${tasksPath}?taskId=${encodeURIComponent(resources.taskId)}`;
      return tasksPath;
    }

    case "resource":
      return getCompleteResourcePath(eventId, "OVERVIEW");

    case "default":
    default:
      return null;
  }
}

/** Destino de qualquer Activity do feed "Minhas Atividades" (evento, usuário ou sistema). */
export function resolveActivityResourcePath(activity: Activity): string | null {
  if (activity.activityType === "event") {
    return resolveEventActivityResourcePath(activity.eventId, activity);
  }

  if (activity.activityType === "user") {
    switch (activity.kind) {
      case "user-profile-updated":
        return CompleteSettingsPaths.PROFILE;
      case "user-password-changed":
        return CompleteSettingsPaths.AUTHENTICATION;
      case "user-task-assigned":
        return `${CompleteDesktopPaths.ACTIVITIES_TASKS}/meus`;
      default:
        return null;
    }
  }

  // Avisos do sistema não apontam para nenhuma tela.
  return null;
}
