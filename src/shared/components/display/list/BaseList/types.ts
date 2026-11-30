import { PaginationVariant } from "@/shared/types/navigation/page.navigation.types";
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
  /** Formato de um item: usado em todos os skeletons (inicial, reload, loadMore). */
  skeletonItem?: ReactNode | ((index: number) => ReactNode);
  emptyComponent?: ReactNode;
  isEmpty?: boolean;
  cardAspectRatio?: string;
  cardMaxWidth?: number;
  gap?: number;
  loadMore?: () => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
  manualLoadComponent?:
    | ReactNode
    | ((onClick: () => void, isLoading: boolean) => ReactNode);
  autoLoadLimit?: number;
  loadMoreDebounceMs?: number;
  containerClassName?: string;
  listClassName?: string;
  cardClassName?: string;
  cardStyle?: CSSProperties;
  emptyWrapperClassName?: string;
  defaultEmptyClassName?: string;
  usePagination?: boolean;
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  paginationSize?: "sm" | "md" | "lg";
  paginationMaxVisiblePages?: number;
  paginationShowFirstLast?: boolean;
  paginationVariant?: PaginationVariant;
  skeletonCardHeight?: string;
  leftSidebarRenderer?: (item: T, index: number) => ReactNode;
  leftSidebarWidth?: number;
  // Só a lista rola; a paginação (usePagination) fica fixa, fora do scroll.
  // Precisa de altura limitada em algum ancestral (pai flex-column com
  // max-height, ex: BasePopover com maxHeight) ou em `containerClassName`
  // (max-height) — sem limite, a lista só cresce e nada rola.
  scrollable?: boolean;
}
