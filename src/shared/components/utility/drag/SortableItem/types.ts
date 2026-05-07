export interface SortableItemProps {
  id: string | number;
  children: React.ReactNode;
  className?: string;
  wrapperClassName?: string;
  style?: React.CSSProperties;
  useHandle?: boolean;
  handleAriaLabel?: string;
  renderHandle?: (props: { attributes: any; listeners: any; isDragging: boolean }) => React.ReactNode;
  onMountRef?: (el: HTMLElement | null) => void;
};