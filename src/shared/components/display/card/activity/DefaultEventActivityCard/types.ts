import { EventActivity } from "@/shared/types/features/activity/activity.types";

export interface DefaultEventActivityCardProps {
  activity: EventActivity;
  eventName?: string;
  className?: string;
  onClick?: () => void;
  showEventName?: boolean;
  compact?: boolean;
}