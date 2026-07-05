export interface SelectionState<TId extends string = string> {
  selectedIds: Set<TId>;
  isSelected: (id: TId) => boolean;
  toggle: (id: TId) => void;
  select: (id: TId) => void;
  deselect: (id: TId) => void;
  selectAll: (ids: TId[]) => void;
  deselectAll: () => void;
  count: number;
  isEmpty: boolean;
}

export interface SelectionConfig<TId extends string = string> {
  initialIds?: TId[];
  // Persiste seleção ao mudar de página (ids fora da página atual são mantidos)
  persistent?: boolean;
}
