import { EVENT_ROLE_PERMISSIONS } from "@/features/events/types/event.permissions.types";
import type {
  EventPermissionPreset,
  EventRolePermissions,
  EventRolePermissionsMap,
} from "@/features/events/types/event.permissions.types";
import { DefaultEventRolePermissions } from "./defaultEventRolePermissions";

const allTrue = (): Partial<EventRolePermissions> =>
  Object.fromEntries(EVENT_ROLE_PERMISSIONS.map((p) => [p, true])) as Partial<EventRolePermissions>;

// Espelha exatamente os mapas de
// santa-avalia-api/src/domains/events/helpers/defaultEventPermissions.ts —
// preview client-side (matriz travada por preset) sem round-trip. O backend é
// quem de fato persiste `roles` quando o preset != "custom" (source of truth
// real); se os presets mudarem de significado, ajustar os dois arquivos
// juntos.

// Preset "open"/"Aberto" — avaliadores e gerentes com permissões amplas.
// gerente chega perto do organizador (só falta canManageSettings);
// avaliador também convida gente e mexe em recursos, além de avaliar.
export const OpenEventRolePermissions: EventRolePermissionsMap = {
  administrador: allTrue(),
  gerente: {
    canEditEvent: true,
    canManageMembers: true,
    canManageResources: true,
    canInviteGuests: true,
    canViewActivities: true,
    canExportData: true,
    canGrade: true,
    canPublish: true,
    canManageSessions: true,
    canManageEvaluations: true,
    canGenerateReports: true,
  },
  avaliador: {
    canGrade: true,
    canViewActivities: true,
    canManageResources: true,
    canInviteGuests: true,
    canManageSessions: true,
  },
};

// Preset "strict"/"Restrito" — só organizador/administrador editam o evento
// em si; gerente ainda gerencia membros e recursos (precisa disso pro
// trabalho do dia a dia), avaliador fica só com avaliação.
export const StrictEventRolePermissions: EventRolePermissionsMap = {
  administrador: allTrue(),
  gerente: {
    canManageMembers: true,
    canManageResources: true,
    canViewActivities: true,
    canManageSessions: true,
    canManageEvaluations: true,
    canGenerateReports: true,
  },
  avaliador: {
    canGrade: true,
  },
};

export const EVENT_PERMISSION_PRESET_MAPS: Record<EventPermissionPreset, EventRolePermissionsMap> = {
  default: DefaultEventRolePermissions,
  open: OpenEventRolePermissions,
  strict: StrictEventRolePermissions,
  custom: {},
};
