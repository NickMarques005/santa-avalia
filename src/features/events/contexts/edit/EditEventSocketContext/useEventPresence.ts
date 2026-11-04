import { useCollaborationEnabled } from "@/shared/hooks/collaboration/CollaborationEnabledContext";
import type { EventCompactMember } from "@/features/events/types/event.view.types";
import { useEditEventSocket } from "./useEditEventSocket";

const NO_ONLINE_MEMBERS: EventCompactMember[] = [];

// Presença online da edição do evento. `isEnabled` = configuração `collaboration.presence.edit`: desligada, devolve
// vazio e quem consome esconde o chip/contagem. O socket continua na room (o cache do evento depende dela).
export const useEventPresence = () => {
  const { onlineCount, onlineMembers, isPresenceReady } = useEditEventSocket();
  const isEnabled = useCollaborationEnabled();
  if (!isEnabled) return { onlineCount: 0, onlineMembers: NO_ONLINE_MEMBERS, isPresenceReady: true, isEnabled };
  return { onlineCount, onlineMembers, isPresenceReady, isEnabled };
};
