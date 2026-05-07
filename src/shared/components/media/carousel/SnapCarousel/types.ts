export interface SnapCarouselProps<T> {
  items: T[];
  /** Renderiza cada item como um card do carrossel */
  renderItem: (item: T, index: number) => React.ReactNode;
  /** Largura fixa de cada card em px (padrão: 280) */
  itemWidth?: number;
  /** Gap entre cards em px (padrão: 16) */
  gap?: number;
  /**
   * Quantos cards avançar/retroceder ao clicar nos botões de navegação.
   * Padrão: 2
   */
  scrollStep?: number;
  /** Exibe botões de navegação com setas (padrão: true) */
  showNavButtons?: boolean;
  /** Exibe fade nas bordas indicando scroll (padrão: true) */
  showEdgeFade?: boolean;
  className?: string;
}
