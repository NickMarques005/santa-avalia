import { ActivityPeriodUnit } from "@/features/activities/constants/activity-period-unit.options";
import { RenderViewType } from "@/shared/types/controls/view.types";

export type ActivitySortOrder = "recent" | "oldest";

export interface EventActivityControlsProps {
  periodUnit: ActivityPeriodUnit;
  onPeriodUnitChange: (periodUnit: ActivityPeriodUnit) => void;
  isRangeActive: boolean;
  onRangeActiveChange: (active: boolean) => void;
  anchorDate: Date;
  onAnchorDateChange: (date: Date) => void;
  showUnreadOnly: boolean;
  onShowUnreadOnlyChange: (value: boolean) => void;
  unreadCount: number;
  search: string;
  onSearchChange: (value: string) => void;
  sortOrder: ActivitySortOrder;
  onSortOrderChange: (order: ActivitySortOrder) => void;
  onExport?: () => void;
  onMarkAllRead?: () => void;
  onRefresh?: () => void;
  isRefreshing?: boolean;
  view: RenderViewType;
  onViewChange: (view: RenderViewType) => void;
}
