import { BaseHeaderProps } from "@/shared/types/components/header.types";

export interface MobileMainPageHeaderProps extends BaseHeaderProps {
  onMenuToggle?: () => void;
  menuToggleKey?: string;
  // Ações extras à esquerda da conta/auth (busca, "Em andamento") — as mesmas do MainPageHeader. O header não conhece features.
  leadingActions?: React.ReactNode;
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
}