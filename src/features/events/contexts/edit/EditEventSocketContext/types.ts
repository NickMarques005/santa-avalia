import type { EventCompactMember } from "@/features/events/types/event.view.types";

// Presença online do evento atual — mesma room event:{id} que este provider
// já assina para sincronizar o cache. onlineCount/onlineMembers já vêm
// deduplicados por usuário do backend (ver EventPresenceUpdatePayload).
export interface EditEventSocketContextValue {
  onlineCount: number;
  onlineMembers: EventCompactMember[];
  // false até o primeiro presence:update do evento atual chegar — usado para
  // exibir skeleton em vez de "0 online" enquanto a presença real não chegou.
  isPresenceReady: boolean;
}

export interface EditEventSocketProviderProps {
  children: React.ReactNode;
}
