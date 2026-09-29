import { useMemo } from "react";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { isUserOrganizerInEvent } from "@/shared/utils/permissions/eventOrganizerPermissions";
import { getEffectiveEventPermission } from "@/shared/utils/permissions/getEffectiveEventPermission";
import type { AcademicEvent } from "@/features/events/types/event.types";
import type { EventRole } from "@/features/events/types/event.structure.types";

export interface UseEventManagementPermissionsResult {
  isOrganizer: boolean;
  canEditEvent: boolean;
  canDuplicate: boolean;
  canArchive: boolean;
  canDelete: boolean;
  canPublish: boolean;
  canManageSettings: boolean;
  canManageMembers: boolean;
  canManageResources: boolean;
  canInviteGuests: boolean;
  canExportData: boolean;
  canManageSessions: boolean;
  canGenerateReports: boolean;
  hasAnyManagementAccess: boolean;
}

// Reaproveita isUserOrganizerInEvent + getEffectiveEventPermission (utils já
// existentes, sem consumidor até agora) — resolve se o usuário atual pode
// duplicar/arquivar/excluir o evento, pra gatear a aba "Gestão" e seus cards.
export function useEventManagementPermissions(
  event?: AcademicEvent | null,
): UseEventManagementPermissionsResult {
  const { user } = useUser();

  return useMemo(() => {
    const isOrganizer = isUserOrganizerInEvent(user?.id ?? "", event);
    const role = (isOrganizer ? "organizador" : user?.role) as EventRole;

    const canEditEvent = getEffectiveEventPermission(role, "canEditEvent", {
      isOrganizer,
      eventRoleOverrides: event?.settings?.roles,
    });

    // Excluir é mais crítico que editar campos — exige ser organizador,
    // não basta canEditEvent (conforme já definido em 1.2).
    const canDelete = isOrganizer;
    const canArchive = isOrganizer || canEditEvent;
    const canDuplicate = isOrganizer || canEditEvent;
    // Só a permissão de papel (pode tentar publicar) — o gate de "está
    // pronto pra publicar" (projetos publicados, forms publicados, pesos
    // etc.) é outro sinal, calculado em useEventPublishReadiness e consumido
    // separadamente por quem chama publish (ver EditEventPublicationContext).
    const canPublish = getEffectiveEventPermission(role, "canPublish", {
      isOrganizer,
      eventRoleOverrides: event?.settings?.roles,
    });

    const canManageSettings = getEffectiveEventPermission(role, "canManageSettings", {
      isOrganizer,
      eventRoleOverrides: event?.settings?.roles,
    });

    const canManageMembers = getEffectiveEventPermission(role, "canManageMembers", {
      isOrganizer,
      eventRoleOverrides: event?.settings?.roles,
    });

    const canManageResources = getEffectiveEventPermission(role, "canManageResources", {
      isOrganizer,
      eventRoleOverrides: event?.settings?.roles,
    });

    const canInviteGuests = getEffectiveEventPermission(role, "canInviteGuests", {
      isOrganizer,
      eventRoleOverrides: event?.settings?.roles,
    });

    const canExportData = getEffectiveEventPermission(role, "canExportData", {
      isOrganizer,
      eventRoleOverrides: event?.settings?.roles,
    });

    const canManageSessions = getEffectiveEventPermission(role, "canManageSessions", {
      isOrganizer,
      eventRoleOverrides: event?.settings?.roles,
    });

    const canGenerateReports = getEffectiveEventPermission(role, "canGenerateReports", {
      isOrganizer,
      eventRoleOverrides: event?.settings?.roles,
    });

    return {
      isOrganizer,
      canEditEvent,
      canDuplicate,
      canArchive,
      canDelete,
      canPublish,
      canManageSettings,
      canManageMembers,
      canManageResources,
      canInviteGuests,
      canExportData,
      canManageSessions,
      canGenerateReports,
      hasAnyManagementAccess: canDuplicate || canArchive || canDelete,
    };
  }, [user, event]);
}

export default useEventManagementPermissions;
