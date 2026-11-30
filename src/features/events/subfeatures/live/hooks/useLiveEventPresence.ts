import { useMemo } from "react";
import type { EventLiveData } from "@/features/events/types/event.live.types";
import { isPresenceEnabled } from "@/features/events/helpers/presenceSetting.helper";

// Presença do evento (quem está online). Vem do snapshot de EventLiveData, que o
// CurrentEventLiveSocketProvider atualiza com `presence:update`; os consumidores só dependem deste hook.
export function useLiveEventPresence(event: EventLiveData | null) {
  const onlineMembers = useMemo(() => event?.onlineMembers ?? [], [event?.onlineMembers]);
  const onlineIds = useMemo(() => new Set(onlineMembers.map((member) => member.id)), [onlineMembers]);

  return {
    // `collaboration.presence.live`: só a presença SOCIAL (chip/bloco "online" do header). `onlineIds`/`onlineCount` seguem
    // valendo para o acompanhamento dos avaliadores (LiveActiveEvaluatorsCard, "ativos agora").
    isSocialEnabled: isPresenceEnabled(event?.settings, "live"),
    onlineCount: event?.activeNowCount ?? onlineMembers.length,
    onlineMembers,
    onlineIds,
  };
}
