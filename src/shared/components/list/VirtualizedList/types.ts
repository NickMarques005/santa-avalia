import { CSSProperties, ReactNode } from "react";

/**
 * Tipo do render prop que pode ser utilizado para o botão/manual load.
 *
 * Recebe:
 *  - onClick: função disparadora do load manual
 *  - isLoading: boolean informando se já está carregando
 */
export type ManualLoadRenderer = (
  onClick: () => void,
  isLoading: boolean
) => ReactNode;

/**
 * Props do VirtualizedList (genérico em T = item)
 */
export type VirtualizedListProps<T> = {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;

  // layout
  height?: number;
  itemHeight?: number;
  overscan?: number;
  threshold?: number;
  gap?: number;

  // paginação / load
  onLoadMore?: () => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;

  // loading inicial
  initialLoading?: boolean;
  initialLoadingComponent?: ReactNode;

  // loading de "reload" (ex: busca, filtro)
  reloadLoading?: boolean;

  // paginação
  paginatedLoadingComponent?: ReactNode; // para o modo "loader" (spinner full-width)
  paginatedLoadingMode?: "loader" | "skeleton";
  paginatedSkeletonCount?: number;
  paginatedSkeletonItem?: ReactNode | ((index: number) => ReactNode);
  paginatedSentinelHeight?: number;

  // comportamento de auto-load vs manual
  autoLoadLimit?: number; // quantas vezes carregar automaticamente (default: Infinity)
  manualLoadComponent?: ReactNode | ManualLoadRenderer;

  // container / misc
  className?: string;
  containerStyle?: CSSProperties;

  // debouncing / throttling
  loadMoreDebounceMs?: number;
  loadMoreThrottleMs?: number;

  isEmpty?: boolean;
  emptyComponent?: ReactNode;
};
