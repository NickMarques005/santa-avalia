import { UserRole } from "@/shared/types/auth/userRole.types";
import { Placement } from "@floating-ui/react";
import { RefObject } from "react";

export interface AccountMenuPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: RefObject<HTMLElement | null>;
  avatarUri?: string;
  name?: string;
  email?: string | null;
  userRole?: UserRole;
  username?: string;
  style?: React.CSSProperties | undefined;
  placement?: Placement;
  /**
   * Atalhos para o que o header mobile esconde (≤ mobileMedium). Cada item só
   * aparece se o handler vier e nesse breakpoint.
   */
  onOpenNotifications?: () => void;
  unreadNotifications?: number;
  onOpenExplore?: () => void;
  onOpenPublic?: () => void;
}
