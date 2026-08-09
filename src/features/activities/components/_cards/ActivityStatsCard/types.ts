import { EventActivity } from "@/features/activities/types/activity.types";

export interface ActivityStatsCardProps {
    activities: EventActivity[];
    className?: string;
}