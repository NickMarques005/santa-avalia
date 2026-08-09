import type { RenderViewType } from "@/shared/types/controls/view.types";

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
}
