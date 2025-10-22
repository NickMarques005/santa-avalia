import { BaseHeaderProps } from "@/shared/types/components/header.types";

export interface MobileDesktopHeaderProps extends BaseHeaderProps {
  onMenuToggle: () => void;
  menuTriggerRef?: React.RefObject<HTMLElement | null>;
}