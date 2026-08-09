import { ActivityBase } from "@/features/activities/types/activity.types";

export interface EventActivityListProps {
  activities: ActivityBase[];
  eventName?: string;
  onActivityClick?: (activity: ActivityBase) => void;
  initialLoading?: boolean;
}