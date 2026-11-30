import { EventActivity } from "@/features/activities/types/activity.types";

export interface DefaultEventActivityCardProps {
  activity: EventActivity;
  eventName?: string;
  className?: string;
  onClick?: () => void;
  showEventName?: boolean;
  compact?: boolean;
  isUnread: boolean;
}