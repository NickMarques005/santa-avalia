import { BaseHeaderProps } from "@/shared/types/components/header.types";

export interface MobileAppHeaderProps extends BaseHeaderProps {
  onMenuToggle: () => void;
  menuTriggerRef?: React.RefObject<HTMLElement | null>;
}