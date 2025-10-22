import type { AppUser } from "@/shared/types/user/user.types";
import type { AcademicEvent, EventMember } from "@/shared/types/features/event/event.types";
import { isUserOrganizerInEvent } from "../permissions/eventOrganizerPermissions";

/* Converte AppUser -> EventMember adicionando isOrganizer */
export function toEventMember(user: AppUser, isOrganizer = false): EventMember {
  return {
    ...user,
    isOrganizer,
  } as EventMember;
}

/**
 * Separa uma lista de membros em organizadores e membros regulares.
 * Usa isUserOrganizerInEvent para decidir (com base no evento).
 */
export function separateMembersByRole(
  members: AppUser[],
  event?: AcademicEvent | null
): { organizers: EventMember[]; regularMembers: EventMember[] } {
  const organizers: EventMember[] = [];
  const regularMembers: EventMember[] = [];

  for (const member of members) {
    const isOrganizer = isUserOrganizerInEvent(member.id, event);
    const eventMember = toEventMember(member, isOrganizer);
    if (isOrganizer) organizers.push(eventMember);
    else regularMembers.push(eventMember);
  }

  return { organizers, regularMembers };
}
