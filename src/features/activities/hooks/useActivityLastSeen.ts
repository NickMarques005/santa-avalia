import { useCallback } from "react";
import type { ActivityLastSeenScope } from "@/features/activities/types/activity-last-seen.types";
import { useGetActivityLastSeen } from "@/features/activities/services/useGetActivityLastSeen.api";
import { useMarkActivitySeen } from "@/features/activities/services/useMarkActivitySeen.api";
import { useMarkActivityRead } from "@/features/activities/services/useMarkActivityRead.api";
import { useMarkAllActivitySeen } from "@/features/activities/services/useMarkAllActivitySeen.api";
import { useToggleActivityUnmarked } from "@/features/activities/services/useToggleActivityUnmarked.api";

interface UseActivityLastSeenOptions {
  scope: ActivityLastSeenScope;
  eventId?: string; // obrigatório apenas quando scope === "event"
}

/**
 * ActivityLastSeen real — GET /activities/last-seen +
 * POST mark-seen/mark-all-seen + PATCH toggle-unmarked. createdAt/
 * latestCreatedAt nunca são calculados aqui: o backend busca a atividade
 * (ou a mais recente do escopo) e deriva o watermark server-side.
 *
 * scope "event" -> feed da EditEventActivitiesPage (passa eventId)
 * scope "global" -> feed da MyActivitiesPage (sem eventId)
 */
export function useActivityLastSeen({ scope, eventId }: UseActivityLastSeenOptions) {
  const { data: lastSeen = null } = useGetActivityLastSeen({ scope, eventId });

  const markSeenMutation = useMarkActivitySeen();
  const markReadMutation = useMarkActivityRead();
  const markAllSeenMutation = useMarkAllActivitySeen();
  const toggleUnmarkedMutation = useToggleActivityUnmarked();

  const markSeenUpTo = useCallback(
    (activityId: string) => {
      markSeenMutation.mutate({ scope, eventId, activityId });
    },
    [scope, eventId, markSeenMutation],
  );

  // Marca só essa atividade como lida (ao contrário de markSeenUpTo, não
  // avança o watermark — não afeta nenhuma outra atividade da lista).
  const markRead = useCallback(
    (activityId: string) => {
      markReadMutation.mutate({ scope, eventId, activityId });
    },
    [scope, eventId, markReadMutation],
  );

  const markAllSeen = useCallback(() => {
    markAllSeenMutation.mutate({ scope, eventId });
  }, [scope, eventId, markAllSeenMutation]);

  const toggleUnmarked = useCallback(
    (activityId: string) => {
      toggleUnmarkedMutation.mutate({ scope, eventId, activityId });
    },
    [scope, eventId, toggleUnmarkedMutation],
  );

  return { lastSeen, markSeenUpTo, markRead, markAllSeen, toggleUnmarked };
}
