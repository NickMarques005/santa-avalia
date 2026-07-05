import { IconType } from "react-icons";

export interface PillRemovableCardProps {
  id: string;
  name: string;
  description?: string;
  avatarUrl?: string;
  fallbackIcon?: IconType;
  fallbackIconColor?: string;
  iconBg?: string;
  onRemove?: () => void;
  ariaLabel?: string;
  className?: string;
}
