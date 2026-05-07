import { UserRole } from "@/shared/types/auth/userRole.types";

export interface MobileUserNavigationToggleProps {
  userName: string;
  accountImageUri?: string;
  triggerRef: React.RefObject<HTMLElement | null>;
  isOpen: boolean;
  onToggle: () => void;
  userRole?: UserRole;
}
