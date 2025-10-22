import { ActivityTimeRange, EventActivityScope } from "@/shared/types/features/activity/activity.types";

export interface EventActivityToolbarProps {
  timeRange: ActivityTimeRange;
  onTimeRangeChange: (value: ActivityTimeRange) => void;
  scopeFilter: EventActivityScope | "all";
  onScopeFilterChange: (value: EventActivityScope | "all") => void;
  onExport?: () => void;
  onMarkAllRead?: () => void;
}