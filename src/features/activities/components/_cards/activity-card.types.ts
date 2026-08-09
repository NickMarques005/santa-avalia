import { Activity } from "@/features/activities/types/activity.types";

export interface BaseActivityCardProps {
  activity: Activity;
  isUnread: boolean;
  canOpenResource: boolean;
  onMarkAsRead: () => void;
  onOpenResource: () => void;
  onOpenActorProfile: () => void;
}

export type MyActivityListCardProps = BaseActivityCardProps;

export interface MyActivityGridCardProps extends BaseActivityCardProps {
  onClick?: () => void;
}
