import {
  BaseNavSidebarSection,
  BaseNavSidebarVariant,
} from "@/shared/components/navigation/nav-bar/BaseNavSidebar/types";

export interface BaseMobileNavSidebarProps {
  sections: BaseNavSidebarSection[];
  variant?: BaseNavSidebarVariant;
  className?: string;
}

export interface MobileNavSectionProps {
  section: BaseNavSidebarSection;
  variant: BaseNavSidebarVariant;
  onNavigate?: () => void;
}

export interface MobileNavItemProps {
  item: BaseNavSidebarSection["items"][number];
  variant: BaseNavSidebarVariant;
  onNavigate?: () => void;
}