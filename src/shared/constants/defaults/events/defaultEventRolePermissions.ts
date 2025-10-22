import {
  EVENT_ROLE_PERMISSIONS,
  EventRolePermissions,
  EventRolePermissionsMap,
} from "@/shared/types/features/event/event.permissions.types";

/**
 * Defaults aplicados quando um evento é criado (valores globais iniciais).
 * - administrador: tudo true
 * - gerente: apenas canEditEvent e canManageMembers (por padrão)
 * - avaliador: somente permissão de avaliação
 */
export const DefaultEventRolePermissions: EventRolePermissionsMap = {
  administrador: Object.fromEntries(
    EVENT_ROLE_PERMISSIONS.map((p) => [p, true])
  ) as unknown as Partial<EventRolePermissions>,
  gerente: {
    canEditEvent: true,
    canManageMembers: true,
    canViewActivities: true,
    canExportData: true
  },
  avaliador: {
    canGrade: true,
    canViewActivities: true
  },
};
