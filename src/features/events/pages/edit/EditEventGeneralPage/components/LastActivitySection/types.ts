import { ActivityLastSeen } from "@/features/activities/types/activity-last-seen.types";
import { EventActivity } from "@/features/activities/types/activity.types";
import type { AsyncSectionState } from "../../types/asyncSection.types";

export interface LastActivitySectionProps {
  eventId: string;
  activities: EventActivity[];
  activityLastSeen: ActivityLastSeen | null;
  // Total de não lidas do evento (as `activities` são só as mais recentes). Sem
  // ele, conta só entre as exibidas.
  unreadCount?: number;
  maxItems?: number;
  loadState?: AsyncSectionState;
}
