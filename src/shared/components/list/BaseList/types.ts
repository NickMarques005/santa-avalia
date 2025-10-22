import { ReactNode, CSSProperties } from "react";

export interface BaseListProps<T extends object> {
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;

  reloadLoading?: boolean;
  initialLoading?: boolean;
  initialLoadingComponent?: ReactNode;
  paginatedLoadingComponent?: ReactNode;
  paginatedSkeletonCount?: number;
  paginatedSkeletonItem?: ReactNode | ((index: number) => ReactNode);

  emptyComponent?: ReactNode;
  isEmpty?: boolean;

  cardAspectRatio?: string;
  cardMaxWidth?: number;
  gap?: number;

  loadMore?: () => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
  manualLoadComponent?: ReactNode | ((onClick: () => void, isLoading: boolean) => ReactNode);
  autoLoadLimit?: number;
  loadMoreDebounceMs?: number;

  containerClassName?: string;
  listClassName?: string;
  cardClassName?: string;
  cardStyle?: CSSProperties;
  emptyWrapperClassName?: string;
  defaultEmptyClassName?: string;
}