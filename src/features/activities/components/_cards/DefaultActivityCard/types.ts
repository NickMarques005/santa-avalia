import { EventActivity, UserActivity, AppActivity } from "@/features/activities/types/activity.types";

export interface DefaultActivityCardProps {
 activity: EventActivity | UserActivity | AppActivity;
  className?: string;
  onClick?: () => void;
  showSeverity?: boolean;
}