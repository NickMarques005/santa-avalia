import { ReactNode } from "react";

export interface GroupedGridGroup<T> {
  key: string;
  label: string;
  items: T[];
}

export interface GroupedGridProps<T> {
  groups: GroupedGridGroup<T>[];
  renderCard: (item: T, index: number) => ReactNode;
  minCardWidth?: number;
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
  cardClassName?: string;
}
