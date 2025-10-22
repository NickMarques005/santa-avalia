import { ActivityBase } from "@/shared/types/features/activity/activity.types";

export interface EventActivityListProps {
  activities: ActivityBase[];
  eventName?: string;
  onActivityClick?: (activity: ActivityBase) => void;
  initialLoading?: boolean;
}