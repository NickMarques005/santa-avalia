import type { RenderViewType } from "@/shared/types/controls/view.types";
import type { ActivityPeriodUnit } from "@/features/activities/constants/activity-period-unit.options";

export interface MyActivityControlsProps {
  search: string;
  onSearchChange: (value: string) => void;
  showUnreadOnly: boolean;
  onShowUnreadOnlyChange: (value: boolean) => void;
  unreadCount: number;
  sortOrder: "recent" | "oldest";
  onSortOrderChange: (value: "recent" | "oldest") => void;
  onExport?: () => void;
  onMarkAllRead?: () => void;
  onRefresh: () => void;
  isRefreshing?: boolean;
  view: RenderViewType;
  onViewChange: (view: RenderViewType) => void;
  periodUnit: ActivityPeriodUnit;
  onPeriodUnitChange: (periodUnit: ActivityPeriodUnit) => void;
  isRangeActive: boolean;
  onRangeActiveChange: (active: boolean) => void;
  anchorDate: Date;
  onAnchorDateChange: (date: Date) => void;
}
