import { EventActivity } from "@/features/activities/types/activity.types";

export interface EventActivityListCardProps {
  activity: EventActivity;
  isUnread: boolean;
  canOpenResource: boolean;
  onMarkAsRead: () => void;
  onOpenResource: () => void;
  onOpenActorProfile: () => void;
  isMobileLargeDown?: boolean;
}
