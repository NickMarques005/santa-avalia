import { IconType } from "react-icons";

export interface SelectableCardProps {
  // Selection state
  selected: boolean;
  onSelect: () => void;

  // Content
  title: string;
  description?: string;
  badge?: string;

  // States
  disabled?: boolean;

  // Styling
  className?: string;
  selectedClassName?: string;
  selectedCheckboxClassName?: string;
  selectedBadgeClassName?: string;

  // Icon
  checkIcon?: IconType;
  checkIconSize?: number;
}
