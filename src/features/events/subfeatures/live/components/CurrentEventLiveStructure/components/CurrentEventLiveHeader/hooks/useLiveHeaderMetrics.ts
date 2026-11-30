import { useLiveEventCountdown } from "@/features/events/subfeatures/live/hooks/useLiveEventCountdown";
import { useLiveCurrentSession } from "@/features/events/subfeatures/live/hooks";
import type { EventLiveData } from "@/features/events/types/event.live.types";
import type { LiveHeaderMetrics } from "../types";

// Countdown + sessão atual do header ao vivo. Compartilhado pelo header
// desktop (compact/expand) e pelo mobile — os dois leem as mesmas fontes.
export function useLiveHeaderMetrics(event: EventLiveData | null): LiveHeaderMetrics {
  const { mode, countdown, progress } = useLiveEventCountdown(event);
  const { currentSession, nextOccurrence } = useLiveCurrentSession(event?.id);

  return { mode, countdown, progress, currentSession, nextOccurrence };
}
