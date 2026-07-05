import { EventActivity } from "@/shared/types/features/activity/activity.types";

export interface LastActivitySectionProps {
  activities: EventActivity[];
  eventName?: string;
  eventSlug?: string;
  onViewAllActivities?: () => void;
  onActivityClick?: (activity: EventActivity) => void;
  showEventName?: boolean;
  maxItems?: number;
}
