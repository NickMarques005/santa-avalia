import {
  EVENT_ROLE_PERMISSIONS,
  EventRolePermissions,
  EventRolePermissionsMap,
} from "@/features/events/types/event.permissions.types";

/**
 * Defaults aplicados quando um evento é criado (valores globais iniciais).
 * Espelha exatamente santa-avalia-api/.../defaultEventPermissions.ts
 * (DefaultEventRolePermissions) — ajustar os dois juntos.
 * - administrador: tudo true
 * - gerente: gerencia membros/evento/recursos, enxerga atividades e exporta
 *   dados
 * - avaliador: somente permissão de avaliação
 */
export const DefaultEventRolePermissions: EventRolePermissionsMap = {
  administrador: Object.fromEntries(
    EVENT_ROLE_PERMISSIONS.map((p) => [p, true])
  ) as unknown as Partial<EventRolePermissions>,
  gerente: {
    canEditEvent: true,
    canManageMembers: true,
    canManageResources: true,
    canViewActivities: true,
    canExportData: true,
    canManageSessions: true,
    canManageEvaluations: true,
    canGenerateReports: true
  },
  avaliador: {
    canGrade: true,
    canViewActivities: true
  },
};
