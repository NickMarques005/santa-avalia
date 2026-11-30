import { ReactNode, CSSProperties } from "react";

export interface BaseGridProps<T extends object> {
  items: T[];
  renderCard: (item: T, index: number) => ReactNode;
  reloadLoading?: boolean;
  initialLoading?: boolean;
  paginatedLoadingComponent?: ReactNode;
  paginatedSkeletonCount?: number;
  paginatedSkeletonRows?: number;
  paginatedSkeletonItem?: ReactNode | ((index: number) => ReactNode);
  /** Skeleton com o formato do card: usado nos carregamentos inicial/reload/paginado no lugar da caixa de altura fixa. */
  skeletonCard?: ReactNode | ((index: number) => ReactNode);
  /** Altura estimada da caixa genérica (sem `skeletonCard`) antes do primeiro card ser medido. */
  skeletonCardHeight?: number;
  emptyComponent?: ReactNode;
  isEmpty?: boolean;
  minCardWidth?: number;
  maxCardWidth?: number;
  maxColumns?: number;
  cardAspectRatio?: string | null;
  gap?: number;
  className?: string;
  wrapperClassName?: string;
  cardClassName?: string;
  cardStyle?: CSSProperties | ((item: T, index: number) => CSSProperties);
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
}