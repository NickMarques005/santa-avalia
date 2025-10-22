import { UserRole } from "@/shared/types/auth/userRole.types";
import type { AppUser } from "@/shared/types/user/user.types";
import type { AcademicEvent } from "@/shared/types/features/event/event.types";
import { EventRole } from "@/shared/types/features/event/event.structure.types";
import { EDITABLE_ROLE_KEYS } from "@/shared/constants/permissions/eventRolePermissions";

/* Roles autorizadas a serem organizadores */
export const ORGANIZER_ALLOWED_ROLES: UserRole[] = ["gerente", "administrador"];

/* Checa se uma string role pode ser organizador */
export function roleCanBeOrganizer(role?: string | null): boolean {
  if (!role) return false;
  return ORGANIZER_ALLOWED_ROLES.includes(role as UserRole);
}

/* Checa usando um AppUser */
export function userCanBeEventOrganizer(user?: AppUser | null): boolean {
  if (!user) return false;
  return roleCanBeOrganizer(user.role);
}

// Type-guard: verifica se um EventRole é um dos editáveis
export const isEditableRole = (role: EventRole): role is (typeof EDITABLE_ROLE_KEYS)[number] =>
  (EDITABLE_ROLE_KEYS as readonly string[]).includes(role as string);


export const isEvaluatorRole = (role: string): role is "avaliador" => role === "avaliador";

/**
 * Verifica se um identificador de usuário (uid/_id/id/username) aparece na lista de organizerIds.
 * organizerIds aceita strings ou objetos com toString().
 */
export function isIdentifierInOrganizerIds(
  organizerIds?: Array<string | { toString?: () => string }>,
  user?: (AppUser & { uid?: string; _id?: string }) | null
): boolean {
  if (!user) return false;
  const candidates = new Set<string>();
  if (user.uid) candidates.add(String(user.uid));
  if (user._id) candidates.add(String(user._id));
  if (user.id) candidates.add(String(user.id));
  if (user.username) candidates.add(String(user.username));

  if (candidates.size === 0) return false;
  if (!organizerIds || organizerIds.length === 0) return false;

  for (const oid of organizerIds) {
    if (!oid) continue;
    const s =
      typeof oid === "string" ? oid : String(oid.toString ? oid.toString() : oid);
    if (candidates.has(s)) return true;
  }
  return false;
}

/**
 * Verifica se um dado userId é organizador do evento (procura em organizerIds e em organizers[]).
 */
export function isUserOrganizerInEvent(userId: string, event?: AcademicEvent | null): boolean {
  if (!event || !userId) return false;

  if (Array.isArray(event.organizerIds) && event.organizerIds.includes(userId)) {
    return true;
  }

  if (Array.isArray(event.organizers)) {
    return event.organizers.some((org) => String(org.id) === String(userId));
  }

  return false;
}