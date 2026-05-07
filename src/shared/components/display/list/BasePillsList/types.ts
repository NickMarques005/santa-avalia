import { ReactNode } from "react";

export interface BasePillsListProps<T extends { id: string }> {
  items: T[];

  renderPill: (args: {
    item: T;
    index: number;
    selected: boolean;
    disabled: boolean;
    toggleSelect: () => void;
    selectionMode: boolean;
  }) => ReactNode;

  selectedIds?: Record<string, boolean>;
  onToggleSelect?: (id: string) => void;
  disabledIds?: Record<string, boolean>;
  selectionMode?: boolean;

  maxVisible?: number;

  emptyComponent?: ReactNode;
  isEmpty?: boolean;

  initialLoading?: boolean;
  initialLoadingComponent?: ReactNode;

  reloadLoading?: boolean;

  paginatedSkeletonCount?: number;
  paginatedSkeletonItem?: ReactNode | ((index: number) => ReactNode);

  skeletonClassName?: string;

  loadMore?: () => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
  manualLoadComponent?:
    | ReactNode
    | ((onClick: () => void, isLoading: boolean) => ReactNode);
  autoLoadLimit?: number;
  loadMoreDebounceMs?: number;

  usePagination?: boolean;
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  paginationSize?: "sm" | "md" | "lg";
  paginationMaxVisiblePages?: number;
  paginationShowFirstLast?: boolean;

  gap?: number;

  containerClassName?: string;
  listClassName?: string;
  emptyWrapperClassName?: string;
}
