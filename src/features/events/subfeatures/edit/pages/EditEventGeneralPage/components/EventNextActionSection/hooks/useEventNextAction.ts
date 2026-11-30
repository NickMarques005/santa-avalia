import { useEditEventLifecycle } from "@/features/events/subfeatures/edit/contexts/EditEventLifecycleContext";
import { useEditEventPublication } from "@/features/events/subfeatures/edit/contexts/EditEventPublicationContext";
import { useEventManagementPermissions } from "@/features/events/hooks/useEventManagementPermissions";
import useNow from "@/shared/hooks/time/now/useNow";
import { useEventProjectCount } from "@/features/events/hooks/useEventProjectCount";
import { useOpenGenerateReport } from "@/features/reports/hooks/useOpenGenerateReport";
import { eventReportOrigin } from "@/features/reports/helpers/reportOrigin.helpers";
import type { AcademicEvent } from "@/shared/types/event/event.types";
import { useGeneralPageNavigation } from "../../../hooks/useGeneralPageNavigation";
import { resolveEventNextAction } from "../helpers/resolveEventNextAction";
import type { EventNextAction } from "../types";

// Junta o estado do evento (publicação, ciclo de vida, permissões, relógio) e os
// atalhos de navegação e entrega a "Próxima ação" já resolvida. Precisa estar sob
// os providers da rota de edição (Publication/Lifecycle).
export function useEventNextAction(event: AcademicEvent): EventNextAction {
  const { requestPublish, isPublishing, publishReadiness } = useEditEventPublication();
  const { requestDuplicate, isDuplicating, requestReopen, isReopening } = useEditEventLifecycle();
  const permissions = useEventManagementPermissions(event);
  const navigation = useGeneralPageNavigation(event.id);
  const openGenerateReport = useOpenGenerateReport();
  const now = useNow();
  const { count: projectCount } = useEventProjectCount(event.id);

  return resolveEventNextAction(
    {
      event,
      now,
      projectCount,
      permissions: {
        canPublish: permissions.canPublish,
        canManageResources: permissions.canManageResources,
        canGenerateReports: permissions.canGenerateReports,
        canDuplicate: permissions.canDuplicate,
      },
      publication: {
        isReadinessLoaded: publishReadiness.isReady,
        blockers: publishReadiness.blockers,
        warnings: publishReadiness.warnings,
        isPublishing,
      },
      lifecycle: { isDuplicating, isReopening },
    },
    {
      publish: requestPublish,
      duplicate: requestDuplicate,
      reopen: requestReopen,
      goToResources: () => navigation.toResource("OVERVIEW"),
      goToReports: () => openGenerateReport(eventReportOrigin(event)),
      goToLive: navigation.toLive,
      goToReadinessFix: navigation.toReadinessFix,
    },
  );
}
