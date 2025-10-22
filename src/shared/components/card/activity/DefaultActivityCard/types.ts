import { EventActivity, UserActivity, AppActivity } from "@/shared/types/features/activity/activity.types";

export interface DefaultActivityCardProps {
 activity: EventActivity | UserActivity | AppActivity;
  className?: string;
  onClick?: () => void;
  showSeverity?: boolean;
}