export interface MenuOption<TKey = string> {
  key: TKey;
  name: string;
  icon: string;
}

export interface MenuPopoverProps<TKey = string> {
  isOpen: boolean;
  onClose: () => void;
  options: MenuOption<TKey>[];
  onOptionClick: (key: TKey) => void;
  style?: React.CSSProperties;
  triggerRef?: React.RefObject<HTMLElement>;
}