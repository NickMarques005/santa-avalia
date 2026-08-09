import { useCallback, useState } from "react";
import type {
  ActivityLastSeen,
  ActivityLastSeenScope,
} from "@/features/activities/types/activity-last-seen.types";

interface UseActivityLastSeenOptions {
  userId: string;
  scope: ActivityLastSeenScope;
  eventId?: string; // obrigatório apenas quando scope === "event"
}

/**
 * Mock local de ActivityLastSeen — mesma lógica que o backend real precisa
 * implementar. Quando existir endpoint, troque o useState por
 * fetch + mutation, mantendo a mesma interface de retorno.
 *
 * scope "event" -> feed da EditEventActivitiesPage (passa eventId)
 * scope "global" -> feed da MyActivitiesPage (sem eventId)
 */
export function useActivityLastSeen({
  userId,
  scope,
  eventId,
}: UseActivityLastSeenOptions) {
  const [lastSeen, setLastSeen] = useState<ActivityLastSeen | null>(null);

  const markSeenUpTo = useCallback(
    (activityId: string, createdAt: string) => {
      setLastSeen((prev) => {
        const prevWatermark = prev?.lastSeenAt
          ? new Date(prev.lastSeenAt)
          : null;
        const candidateWatermark = new Date(createdAt);
        const lastSeenAt =
          prevWatermark && prevWatermark > candidateWatermark
            ? prev!.lastSeenAt
            : createdAt;

        return {
          userId,
          scope,
          eventId,
          lastSeenAt,
          lastSeenActivityId: activityId,
          unmarkedActivityIds: (prev?.unmarkedActivityIds ?? []).filter(
            (id) => id !== activityId,
          ),
        };
      });
    },
    [userId, scope, eventId],
  );

  const markAllSeen = useCallback(
    (latestCreatedAt: string) => {
      setLastSeen({
        userId,
        scope,
        eventId,
        lastSeenAt: latestCreatedAt,
        unmarkedActivityIds: [],
      });
    },
    [userId, scope, eventId],
  );

  const toggleUnmarked = useCallback((activityId: string) => {
    setLastSeen((prev) => {
      if (!prev) return prev;
      const isUnmarked =
        prev.unmarkedActivityIds?.includes(activityId) ?? false;
      const unmarkedActivityIds = isUnmarked
        ? (prev.unmarkedActivityIds ?? []).filter((id) => id !== activityId)
        : [...(prev.unmarkedActivityIds ?? []), activityId];
      return { ...prev, unmarkedActivityIds };
    });
  }, []);

  return { lastSeen, markSeenUpTo, markAllSeen, toggleUnmarked };
}
