import type { EventActivity } from "@/features/activities/types/activity.types";

export interface ActivityRowProps {
  activity: EventActivity;
  isUnread: boolean;
}
