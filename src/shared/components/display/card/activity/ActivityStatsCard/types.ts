import { EventActivity } from "@/shared/types/features/activity/activity.types";

export interface ActivityStatsCardProps {
    activities: EventActivity[];
    className?: string;
}