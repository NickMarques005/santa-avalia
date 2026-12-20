import { useMemo } from "react";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { isUserOrganizerInEvent } from "@/shared/utils/permissions/eventOrganizerPermissions";
import { userHasPermissionBasedOnRole } from "@/shared/utils/permissions/userPermissions";
import { getEffectiveEventPermission } from "@/shared/utils/permissions/getEffectiveEventPermission";
import type { AcademicEvent } from "@/shared/types/event/event.types";
import type { EventRole } from "@/shared/types/event/event.structure.types";
import { isEventClosedStatus, isEventStartedStatus } from "@/features/events/helpers/eventStatusHandler";
import { isFormEditorRole } from "@/shared/utils/permissions/formEditorRole";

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
  canManageForms: boolean;
  canInviteGuests: boolean;
  canExportData: boolean;
  canManageSessions: boolean;
  canEditSessionStructure: boolean;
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
    // Duplicar cria um evento novo: também exige o cargo que pode criar evento.
    const canDuplicate = (isOrganizer || canEditEvent) && !!user && userHasPermissionBasedOnRole(user.role, "CREATE_EVENT");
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

    // Evento encerrado/cancelado: criar, importar, editar ou excluir projetos, formulários e
    // disciplinas deixa de ser possível pra todos (o backend também recusa) — só relatórios restam.
    const canManageResources =
      !isEventClosedStatus(event?.status) &&
      getEffectiveEventPermission(role, "canManageResources", {
        isOrganizer,
        eventRoleOverrides: event?.settings?.roles,
      });

    // Formulários: além de gerenciar recursos, exige cargo de Gerente ou acima (mesma regra do back). O Avaliador
    // só lê os formulários, mesmo com "gerenciar recursos" no preset Aberto.
    const canManageForms = canManageResources && isFormEditorRole(user?.role);

    const canInviteGuests = getEffectiveEventPermission(role, "canInviteGuests", {
      isOrganizer,
      eventRoleOverrides: event?.settings?.roles,
    });

    const canExportData = getEffectiveEventPermission(role, "canExportData", {
      isOrganizer,
      eventRoleOverrides: event?.settings?.roles,
    });

    // Evento encerrado/cancelado: sessões só pra consulta (o backend também recusa).
    const canManageSessions =
      !isEventClosedStatus(event?.status) &&
      getEffectiveEventPermission(role, "canManageSessions", {
        isOrganizer,
        eventRoleOverrides: event?.settings?.roles,
      });
    // Vínculos entre sessões e formulários/projetos só mudam antes do evento começar — depois, mexer neles
    // alteraria o que os avaliadores já estão fazendo. Nome, descrição e local seguem editáveis até o fim.
    const canEditSessionStructure = canManageSessions && !isEventStartedStatus(event?.status);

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
      canManageForms,
      canInviteGuests,
      canExportData,
      canManageSessions,
      canEditSessionStructure,
      canGenerateReports,
      hasAnyManagementAccess: canDuplicate || canArchive || canDelete,
    };
  }, [user, event]);
}

export default useEventManagementPermissions;
