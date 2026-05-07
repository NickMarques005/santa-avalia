import { ActivityEntityType } from "@/shared/types/features/activity/activity.types";

export interface ActivityFeedToolbarProps {
  query: string;
  onQueryChange: (q: string) => void;
  entityFilter?: ActivityEntityType | "all";
  onEntityFilterChange: (v: ActivityEntityType | "all") => void;
  onExport?: () => void;
  onMarkAllRead?: () => void;
};