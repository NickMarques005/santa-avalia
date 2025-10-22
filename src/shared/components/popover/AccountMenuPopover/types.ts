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
  style?: React.CSSProperties | undefined;
  placement?: Placement;
}
