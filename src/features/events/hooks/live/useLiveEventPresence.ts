import { useMemo } from "react";
import type { EventLiveData } from "@/features/events/types/event.live.types";

// Presença do evento (quem está online agora). Hoje vem do snapshot inicial em
// EventLiveData; quando o socket da room event:{id} for ligado
// (CurrentEventLiveSocketProvider), é aqui que o payload presence:update
// (EventPresenceUpdatePayload) passa a sobrescrever esse snapshot — os
// consumidores só dependem deste hook.
export function useLiveEventPresence(event: EventLiveData | null) {
  const onlineMembers = useMemo(() => event?.onlineMembers ?? [], [event?.onlineMembers]);
  const onlineIds = useMemo(() => new Set(onlineMembers.map((member) => member.id)), [onlineMembers]);

  return {
    onlineCount: event?.activeNowCount ?? onlineMembers.length,
    onlineMembers,
    onlineIds,
  };
}
