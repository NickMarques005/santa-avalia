import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import {
  getEventEndedLabel,
  isEventClosedStatus,
  isEventStartedStatus,
} from "@/features/events/helpers/eventStatusHandler";

// Fase do evento da edição atual para as travas de UI. O backend recusa as mesmas ações (409 EVENT_CLOSED /
// EVENT_STARTED) — isto só evita oferecer o que vai falhar e explica o motivo.
export function useCurrentEventPhase() {
  const { currentEvent } = useCurrentEditEvent();
  const status = currentEvent?.event?.status;

  return {
    isClosed: isEventClosedStatus(status),
    isStarted: isEventStartedStatus(status),
    endedLabel: getEventEndedLabel(status),
  };
}

export default useCurrentEventPhase;
