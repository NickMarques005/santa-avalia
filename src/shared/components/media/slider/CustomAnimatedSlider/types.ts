export type CustomAnimatedSliderTheme = "light" | "dark";

export interface CustomAnimatedSliderProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  loading?: boolean;
  loadingComponent?: React.ReactNode;
  emptyComponent?: React.ReactNode;
  itemWidth?: number;
  /** Espaçamento máximo entre itens (usado em containers largos). */
  gap?: number;
  /** Espaçamento mínimo entre itens (usado em containers estreitos). Padrão: metade do `gap`. */
  minGap?: number;
  showArrows?: boolean;
  autoPlay?: boolean;
  autoPlayInterval?: number;
  className?: string;
  loadThrottleMs?: number;
  theme?: CustomAnimatedSliderTheme;
}
