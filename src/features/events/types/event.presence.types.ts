import type { EventCompactMember } from "../../../shared/types/event/event.view.types";

// Snapshot completo (não delta) do estado de presença da room event:{id} —
// o servidor reenvia a lista inteira a cada entrada/saída, já deduplicada
// por usuário (não por conexão de socket).
export interface EventPresenceUpdatePayload {
  eventId: string;
  onlineCount: number;
  onlineMembers: EventCompactMember[];
}
