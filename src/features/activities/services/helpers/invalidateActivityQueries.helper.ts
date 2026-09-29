import type { QueryClient } from "@tanstack/react-query";
import type { ActivityLastSeenScope } from "@/features/activities/types/activity-last-seen.types";

// Chamada por toda mutation que muda o estado de leitura (mark-seen/
// mark-all-seen/toggle-unmarked/mark-user-read) — invalida o watermark do
// escopo afetado mais as listas/stats que dependem dele, pra badges e
// contagens refletirem na hora, sem esperar staleTime.
export function invalidateActivityQueries(
  queryClient: QueryClient,
  { scope, eventId }: { scope: ActivityLastSeenScope; eventId?: string },
) {
  queryClient.invalidateQueries({
    queryKey: ["activities", "last-seen", scope, eventId ?? null],
  });

  if (scope === "event" && eventId) {
    queryClient.invalidateQueries({ queryKey: ["activities", "event", eventId] });
  } else {
    queryClient.invalidateQueries({ queryKey: ["activities", "mine"] });
  }
}
