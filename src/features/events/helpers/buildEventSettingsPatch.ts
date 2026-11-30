import type { FieldNamesMarkedBoolean } from "react-hook-form";
import type { EventSettings } from "@/shared/types/event/event.settings.types";
import type { EventRole } from "@/shared/types/event/event.structure.types";
import type { EventRolePermissionsMap } from "@/shared/types/event/event.permissions.types";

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

// O RolePermissionsSchema do backend exige canEditEvent/canManageMembers como boolean em toda role enviada
// no PATCH, e o default de "avaliador" (defaultEventRolePermissions.ts) só define canGrade/canViewActivities;
// sem completar, o PATCH volta 400. Exportado porque o EditEventSettingsProvider aplica o mesmo nos defaults
// do form (buildDefaults): senão o form nasce inválido e qualquer save falha com erro genérico.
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
