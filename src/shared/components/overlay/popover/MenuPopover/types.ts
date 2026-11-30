import type { IconType } from "react-icons";
import { UserRole } from "@/shared/types/auth/userRole.types";
export interface MenuOption<TKey = string> {
  key: TKey;
  name: string;
  icon: IconType;
  allowedRoles?: UserRole[];
}
export interface MenuPopoverProps<TKey = string> {
  isOpen: boolean;
  onClose: () => void;
  options: MenuOption<TKey>[];
  onOptionClick: (key: TKey) => void;
  style?: React.CSSProperties;
  triggerRef?: React.RefObject<HTMLElement>;
  userRole?: UserRole;
}