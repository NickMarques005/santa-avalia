import { BaseHeaderProps } from "@/shared/types/components/header.types";

export interface MainHeaderProps extends BaseHeaderProps {
  sidebarToggle: {
    isOpen: boolean;
    toggle: () => void;
    close: () => void;
    triggerRef?: React.RefObject<HTMLElement | null>;
  };
}