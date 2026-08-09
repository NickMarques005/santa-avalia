import { ReactNode } from "react";

export interface GroupedListGroup<T> {
  key: string;
  label: string;
  items: T[];
}

export interface GroupedListProps<T> {
  groups: GroupedListGroup<T>[];
  renderItem: (item: T, index: number) => ReactNode;
  leftSidebarRenderer?: (item: T, index: number, isLastInGroup: boolean) => ReactNode;
  leftSidebarWidth?: number;
  gap?: number;
  groupGap?: number;
  stickyGroupLabel?: boolean;
  hasMore?: boolean;
  isLoadingMore?: boolean;
  onLoadMore?: () => void;
  loadMoreRootMargin?: string;
  paginatedLoadingComponent?: ReactNode;
  initialLoading?: boolean;
  initialLoadingComponent?: ReactNode;
  isEmpty?: boolean;
  emptyComponent?: ReactNode;
  className?: string;
  groupLabelClassName?: string;
  itemClassName?: string;
}