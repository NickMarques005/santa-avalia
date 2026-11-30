import { BaseHeaderProps } from "@/shared/types/components/header.types";

export interface MobileAdminHeaderProps extends BaseHeaderProps {
  onMenuToggle: () => void;
  menuTriggerRef?: React.RefObject<HTMLElement | null>;
}