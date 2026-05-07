export interface SelectAllContainerProps {
  allSelected: boolean;
  onSelectAll: (checked: boolean) => void;
  itemsCount: number;
}