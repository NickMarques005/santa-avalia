import { ActivityLastSeen } from "@/features/activities/types/activity-last-seen.types";
import { EventActivity } from "@/features/activities/types/activity.types";

export interface LastActivitySectionProps {
  activities: EventActivity[];
  activityLastSeen: ActivityLastSeen | null;
  eventName?: string;
  eventSlug?: string;
  onViewAllActivities?: () => void;
  onActivityClick?: (activity: EventActivity) => void;
  showEventName?: boolean;
  maxItems?: number;
}
