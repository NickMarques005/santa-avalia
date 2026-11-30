import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEventInfoUpdateService } from "@/features/events/hooks/useEventInfoUpdateService";
import type { EventPeriod } from "@/shared/types/common/period/period.types";

// Isola a chamada de mutation atrás de um hook único — reaproveita o
// endpoint existente PATCH events/:id/info (sempre reenviando o período
// inteiro, com startDate/endDate inalterados). Se um endpoint dedicado
// (PATCH events/:id/period/schedule) for criado futuramente (ver
// progress/RDN-3K-sessions-page-redesign-backend-sync.md item 4, stretch),
// só este arquivo precisa mudar.
export function useUpdateEventSchedule() {
  const { currentEvent } = useCurrentEditEvent();
  const event = currentEvent?.event;

  const { updateInfo, isUpdating } = useEventInfoUpdateService({
    id: event?.id ?? "",
  });

  const updateSchedule = (period: EventPeriod) => updateInfo({ period });

  return { updateSchedule, isUpdating };
}

export default useUpdateEventSchedule;
