import { useCallback } from "react";
import { useEventNavigation } from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { getCompleteResourcePath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import type { EventActivity } from "@/features/activities/types/activity.types";

interface UseEventActivityResourceNavigationOptions {
  slug: string;
}

export function useEventActivityResourceNavigation({
  slug,
}: UseEventActivityResourceNavigationOptions) {
  const { navigateToEventEditSub } = useEventNavigation();
  const { navigateTo } = useNavigationHelper();

  const openActivityResource = useCallback(
    (activity: EventActivity): boolean => {
      const { scope, resources } = activity;

      switch (scope) {
        case "project": {
          if (!resources?.projectId) return false;
          const path = getCompleteResourcePath(slug, "PROJECTS");
          navigateTo(`${path}?projectId=${resources.projectId}`);
          return true;
        }

        case "evaluation": {
          if (resources?.evaluationId) {
            const path = getCompleteResourcePath(slug, "EVALUATIONS");
            navigateTo(`${path}?evaluationId=${resources.evaluationId}`);
            return true;
          }
          if (resources?.disciplineId) {
            const path = getCompleteResourcePath(slug, "DISCIPLINES");
            navigateTo(`${path}?disciplineId=${resources.disciplineId}`);
            return true;
          }
          return false;
        }

        case "form":
        case "form-builder": {
          if (!resources?.formId) return false;
          const path = getCompleteResourcePath(slug, "FORMS");
          navigateTo(`${path}?formId=${resources.formId}`);
          return true;
        }

        case "report": {
          if (!resources?.reportId) return false;
          const path = getCompleteResourcePath(slug, "REPORTS");
          navigateTo(`${path}?reportId=${resources.reportId}`);
          return true;
        }

        case "manage-user":
          navigateToEventEditSub(slug, "MEMBERS");
          return true;

        case "event-settings":
          navigateToEventEditSub(slug, "SETTINGS");
          return true;

        case "task":
          navigateToEventEditSub(slug, "TASKS");
          return true;

        case "resource": {
          const path = getCompleteResourcePath(slug, "OVERVIEW");
          navigateTo(path);
          return true;
        }

        // "default" nunca tem destino por definição — não representa um
        // scope real, é o fallback quando o tipo é desconhecido.
        case "default":
        default:
          return false;
      }
    },
    [slug, navigateTo, navigateToEventEditSub],
  );

  return { openActivityResource };
}
