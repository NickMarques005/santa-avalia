import type { FieldNamesMarkedBoolean } from "react-hook-form";
import type { EventSettings } from "@/features/events/types/event.settings.types";
import type { EventRole } from "@/features/events/types/event.structure.types";
import type { EventRolePermissionsMap } from "@/features/events/types/event.permissions.types";

const SETTINGS_GROUP_KEYS = [
  "visibility",
  "permissionPreset",
  "roles",
  "display",
  "registration",
  "notifications",
  "evaluation",
  "submissions",
  "formBuilder",
  "feedback",
  "collaboration",
  "reports",
] as const satisfies readonly (keyof EventSettings)[];

// O PATCH do backend faz deep-merge por grupo de topo — não precisa de diff
// aninhado: se qualquer campo dentro de um grupo estiver dirty, manda o grupo
// inteiro (o merge por cima dos campos não alterados é um no-op seguro).
export function buildEventSettingsPatch(
  dirtyFields: FieldNamesMarkedBoolean<EventSettings>,
  values: EventSettings,
): Partial<EventSettings> {
  const patch: Partial<EventSettings> = {};

  for (const key of SETTINGS_GROUP_KEYS) {
    if (dirtyFields[key]) {
      (patch as Record<string, unknown>)[key] = values[key];
    }
  }

  if (patch.roles) {
    patch.roles = normalizeEventRolePermissions(patch.roles);
  }

  return patch;
}

// RolePermissionsSchema do backend exige canEditEvent/canManageMembers como
// boolean em qualquer role incluída no PATCH — o default de "avaliador"
// (defaultEventRolePermissions.ts) só define canGrade/canViewActivities, então
// sem isso o primeiro toggle numa permissão de avaliador quebraria com 400.
// Exportado porque EditEventSettingsProvider também aplica isso ao montar os
// defaults do form (buildDefaults) — sem essa normalização "na entrada", o
// form nasce com roles.avaliador faltando esses 2 campos obrigatórios do
// schema, e QUALQUER save (mesmo de um campo não relacionado a roles) falha
// na validação cheia do form com um erro genérico e sem pista de onde é.
export function normalizeEventRolePermissions(
  roles: EventRolePermissionsMap,
): EventRolePermissionsMap {
  const normalized: EventRolePermissionsMap = {};
  for (const [role, perms] of Object.entries(roles) as [EventRole, EventRolePermissionsMap[EventRole]][]) {
    if (!perms) continue;
    normalized[role] = {
      ...perms,
      canEditEvent: perms.canEditEvent ?? false,
      canManageMembers: perms.canManageMembers ?? false,
    };
  }
  return normalized;
}
