import { EventActivity } from "@/features/activities/types/activity.types";

export interface EventActivityGridCardProps {
  activity: EventActivity;
  isUnread: boolean;
  onClick?: () => void;
  onMarkAsRead: () => void;
  onOpenResource: () => void;
  onOpenActorProfile: () => void;
  isMobileLargeDown?: boolean;
}
