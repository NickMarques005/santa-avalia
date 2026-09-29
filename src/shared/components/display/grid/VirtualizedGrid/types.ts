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

  // layout / virtualização
  height?: number;       // se definido, usa scroll interno + virtualização; se não, cresce dinamicamente
  // quando height não é definido, habilita virtualização usando o scroll da
  // window/document (document.scrollingElement) em vez de um container interno
  enableWindowScroll?: boolean;
  rowHeight?: number;
  minCardWidth?: number;
  gap?: number;
  overscan?: number;
  maxColumns?: number;

  // linhas de largura total (ex: cabeçalho de grupo) — quebram o chunking
  // fixo de `columns` por linha, ocupando uma linha solteira e renderizando
  // via renderFullWidthItem em vez de renderCard
  isFullWidthItem?: (item: T) => boolean;
  renderFullWidthItem?: (item: T, index: number) => ReactNode;

  // paginação / load
  loadMore?: () => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
  reloadLoading?: boolean;

  // loading inicial
  initialLoading?: boolean;
  initialLoadingComponent?: ReactNode; // override total do skeleton interno

  skeletonItem?: ReactNode | ((index: number) => ReactNode);
  initialSkeletonCount?: number; // linhas de skeleton no loading inicial (default: 2)

  // paginação (scroll infinito ou skeletons)
  paginatedLoadingComponent?: ReactNode; // modo "loader" full-width
  paginatedLoadingMode?: "loader" | "skeleton";
  paginatedSkeletonRows?: number;       // linhas completas de skeleton após os dados (default: 1)
  paginatedSkeletonItem?: ReactNode | ((index: number) => ReactNode); // override do skeletonItem no modo paginado

  // comportamento auto/manual
  autoLoadLimit?: number; // quantas vezes carregar automaticamente (default: Infinity)
  manualLoadComponent?: ReactNode | ManualLoadRenderer;

  // container / misc
  className?: string;
  containerStyle?: CSSProperties;

  // throttling — controla delay nos loadings visuais também
  loadMoreThrottleMs?: number; // >= 300ms aplica delay visual nos loadings

  // estados especiais
  isEmpty?: boolean;
  emptyComponent?: ReactNode;

  // ajustes de altura do footer (loader/manual/sentinel)
  footerBufferHeight?: number;
  paginatedSentinelHeight?: number;
};