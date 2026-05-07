import { BaseHeaderProps } from "@/shared/types/components/header.types";

export interface MobileMainPageHeaderProps extends BaseHeaderProps {
  onMenuToggle?: () => void;
  menuToggleKey?: string;
}