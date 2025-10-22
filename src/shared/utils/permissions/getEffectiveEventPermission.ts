import {
  EventPermissionKey,
  EventRolePermissions,
  EventRolePermissionsMap,
} from "@/shared/types/features/event/event.permissions.types";
import { EventRole } from "@/shared/types/features/event/event.structure.types";

/**
 * Calcula a permissão efetiva considerando (em ordem):
 * 1) se o usuário é organizer do evento (tem tudo)
 * 2) overrides por usuário
 * 3) overrides do evento para o role
 * 4) defaults globais
 */
export function getEffectiveEventPermission(
  role: EventRole,
  perm: EventPermissionKey,
  opts: {
    isOrganizer?: boolean;
    userOverrides?: Partial<EventRolePermissions> | null;
    eventRoleOverrides?: EventRolePermissionsMap | null;
    globalDefaults?: EventRolePermissionsMap | null;
  } = {}
): boolean {
  if (opts.isOrganizer) return true;
  if (opts.userOverrides?.[perm] !== undefined)
    return !!opts.userOverrides[perm];
  const eventOverride = opts.eventRoleOverrides?.[role]?.[perm];
  if (eventOverride !== undefined) return !!eventOverride;
  const def = opts.globalDefaults?.[role]?.[perm];
  return !!def;
}