import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { NOTIFICATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { EventMainTaskKey, EventTaskPhase } from "@/features/events/types/event-task.types";

/** Aviso persistente de marco/fase concluído no evento (ver backend `eventProgressNotifications.service`). */
export interface EventProgressNotification {
  id: string;
  eventId: string;
  eventName: string;
  /** `task:<key>` ou `phase:<n>` — identifica o aviso por evento. */
  progressKey: string;
  // "event_started" não é marco: vira o popup "O evento começou" (ver EventStartedPopup), nunca toast.
  kind: "task" | "phase" | "event_started";
  imageUrl?: string | null;
  locationName?: string | null;
  key?: EventMainTaskKey;
  completedTasks?: number;
  totalTasks?: number;
  phase?: EventTaskPhase;
  nextPhase?: EventTaskPhase | null;
}

export const unseenEventProgressKey = (userId: string | undefined) => ["event-progress", "unseen", userId] as const;

/** Catch-up: marcos/fases concluídos enquanto o usuário não estava vendo (refaz ao voltar para a aba). */
export function useGetUnseenEventProgress(userId: string | undefined) {
  return useRequestQuery<Response<EventProgressNotification[]>>(
    [...unseenEventProgressKey(userId)],
    { endpoint: NOTIFICATION_ENDPOINTS.EVENT_PROGRESS_UNSEEN, method: "GET" },
    {
      enabled: !!userId,
      staleTime: 1000 * 30,
      retry: 1,
      refetchOnWindowFocus: true,
    },
  );
}
