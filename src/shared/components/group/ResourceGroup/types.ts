export interface ResourceGroupItem {
  id: string;
  [key: string]: any;
}

export interface ResourceGroupProps<T extends ResourceGroupItem> {
  items: T[];
  total: number;
  maxVisible?: number;
  renderItem: (item: T, index: number) => React.ReactNode;
  onViewAll?: () => void;
  emptyLabel?: string;
  className?: string;
}