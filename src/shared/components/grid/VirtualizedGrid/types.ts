// types.ts
import { CSSProperties, ReactNode } from "react";

/**
 * Tipo do render prop para o botão/manual load.
 *
 * Recebe:
 * - onClick: função disparadora do load manual
 * - isLoading: boolean indicando se já está carregando
 */
export type ManualLoadRenderer = (
  onClick: () => void,
  isLoading: boolean
) => ReactNode;

/**
 * Props do VirtualizedGrid (genérico em T = item).
 */
export type VirtualizedGridProps<T extends object> = {
  // dados e render
  items: T[];
  renderCard: (item: T, index: number) => ReactNode;

  // layout / virtuoso
  height?: number; // Se definido, usa scroll interno + virtualização. Se não, cresce dinamicamente
  rowHeight?: number;
  minCardWidth?: number;
  gap?: number;
  overscan?: number;
  maxColumns?: number;

  // paginação / load
  loadMore?: () => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
  reloadLoading?: boolean;

  // loading inicial
  initialLoading?: boolean;
  initialLoadingComponent?: ReactNode;

  // paginação (scroll infinito ou skeletons)
  paginatedLoadingComponent?: ReactNode; // modo "loader" full-width
  paginatedLoadingMode?: "loader" | "skeleton";
  paginatedSkeletonCount?: number;
  paginatedSkeletonRows?: number;
  paginatedSkeletonItem?: ReactNode | ((index: number) => ReactNode);

  // comportamento auto/manual
  autoLoadLimit?: number; // quantas vezes carregar automaticamente (default: Infinity)
  manualLoadComponent?: ReactNode | ManualLoadRenderer;

  // container / misc
  className?: string;
  containerStyle?: CSSProperties;

  // throttling - agora controla delay nos loadings visuais também
  loadMoreThrottleMs?: number; // >= 300ms aplica delay visual nos loadings

  // estados especiais
  isEmpty?: boolean;
  emptyComponent?: ReactNode;

  // ajustes de altura do footer
  footerBufferHeight?: number;
  paginatedSentinelHeight?: number;
};
