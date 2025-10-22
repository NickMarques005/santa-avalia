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

  // empty / initial
  emptyComponent?: ReactNode;
  isEmpty?: boolean;

  // initial / reload
  initialLoading?: boolean;
  reloadLoading?: boolean;
  initialLoadingComponent?: ReactNode;

  // paginated
  paginatedLoading?: boolean;
  paginatedSkeletonCount?: number;
  paginatedSkeletonItem?: ReactNode | ((index: number) => ReactNode);

  // pagination actions
  loadMore?: () => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
  manualLoadComponent?: ReactNode | ((onClick: () => void, isLoading: boolean) => ReactNode);

  // styles
  containerClassName?: string;
  listClassName?: string;
}