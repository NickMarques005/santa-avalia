import { ActivityBase } from "@/shared/types/features/activity/activity.types";

export interface DefaultEventActivityCardProps {
  activity: ActivityBase;
  eventName?: string;
  className?: string;
  onClick?: () => void;
  showEventName?: boolean;
  compact?: boolean;
}