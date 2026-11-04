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
  isLoading: boolean,
) => ReactNode;

/**
 * Props do VirtualizedList (genérico em T = item)
 */
export type VirtualizedListProps<T> = {
  items: T[]; // array de itens a serem renderizados na lista
  renderItem: (item: T, index: number) => React.ReactNode; // função de renderização de cada item (recebe o item e seu índice)
  /**
   * Chave estável do item. Sem ela o índice é a chave — o que embaralha o estado/a medição das linhas quando itens são
   * inseridos no meio ou removidos (lista agrupada, seções recolhíveis, páginas que se fundem).
   */
  getItemKey?: (item: T, index: number) => React.Key;
  /**
   * Rola até o item de índice `index` (alinhado ao topo). Cada novo objeto dispara uma rolagem — passe um objeto
   * novo só quando quiser rolar de novo (ex.: foco vindo da URL, quando o item acabou de ser carregado).
   */
  scrollToIndex?: { index: number } | null;

  // layout
  height?: number; // altura do container da lista (obrigatória para virtualização)
  itemHeight?: number; // altura fixa dos itens (obrigatória para virtualização)
  overscan?: number; // quantidade de itens extras a renderizar além do viewport (para scroll mais suave)
  threshold?: number; // número de itens antes do final para disparar o loadMore
  gap?: number; // gap entre os itens (em px)

  // paginação / load
  onLoadMore?: () => void; // callback disparado para carregar mais itens
  hasMore?: boolean; // indica se há mais itens para carregar (controla se o loadMore deve ser disparado ao atingir o final)
  isLoadingMore?: boolean; // indica se já está carregando mais itens (para evitar chamadas duplicadas)

  // loading inicial
  initialLoading?: boolean; // indica se a lista está no estado de loading inicial (ex: carregamento da primeira página)
  initialLoadingComponent?: ReactNode; // componente a ser exibido durante o loading inicial (substitui a lista inteira)

  // loading de "reload" (ex: busca, filtro)
  reloadLoading?: boolean; // indica se a lista está no estado de loading por reload (ex: mudança de filtro, busca)

  // paginação
  paginatedLoadingComponent?: ReactNode; // componente a ser exibido durante o carregamento de mais itens (renderizado no final da lista)
  paginatedLoadingMode?: "loader" | "skeleton"; // modo de exibição do loading de paginação (loader = spinner, skeleton = itens de carregamento)
  paginatedSkeletonCount?: number; // quantidade de itens de skeleton a serem exibidos durante o loading de paginação (aplicável apenas se paginatedLoadingMode = "skeleton")
  paginatedSkeletonItem?: ReactNode | ((index: number) => ReactNode); // componente de skeleton a ser exibido durante o loading de paginação (aplicável apenas se paginatedLoadingMode = "skeleton")
  paginatedSentinelHeight?: number; // altura do sentinel para detecção de scroll infinito (pode ser útil para evitar problemas de detecção em itens muito altos ou baixos)

  // comportamento de auto-load vs manual
  autoLoadLimit?: number; // quantidade de páginas a serem carregadas automaticamente antes de exigir load manual (útil para evitar scroll infinito em casos de muitos itens)
  manualLoadComponent?: ReactNode | ManualLoadRenderer; // componente ou render prop a ser exibido para disparar o load manual (após atingir o autoLoadLimit)

  skeletonItem?: ReactNode | ((index: number) => ReactNode);
  initialSkeletonCount?: number; // quantos items skeleton no loading inicial

  // container / misc
  className?: string;
  containerStyle?: CSSProperties;

  // debouncing / throttling
  loadMoreDebounceMs?: number; // tempo de debounce para a função de loadMore (em ms)
  loadMoreThrottleMs?: number; // tempo de throttle para a função de loadMore (em ms, útil para evitar múltiplas chamadas em scroll rápido)

  isEmpty?: boolean; // indica se a lista está vazia (para exibir o emptyComponent mesmo que não seja o loading inicial)
  emptyComponent?: ReactNode; // componente a ser exibido quando a lista estiver vazia (substitui a lista inteira, renderizado apenas se isEmpty = true)

  /**
   * Callback chamado sempre que os índices visíveis mudam.
   * Usado para detectar quais itens entraram no viewport (ex: auto-mark-as-read).
   */
  onVisibleItemsChange?: (indices: number[]) => void;
  /**
   * Margem negativa (em px) aplicada ao topo e base do viewport para detecção de visibilidade real.
   * Itens precisam estar pelo menos X pixels dentro do container para serem considerados visíveis.
   * Default: 16. Valores maiores evitam marcar como lido itens mal visíveis nas bordas.
   */
  visibilityRootMargin?: number;
};
