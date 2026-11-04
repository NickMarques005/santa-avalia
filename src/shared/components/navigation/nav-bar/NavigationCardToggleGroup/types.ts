import { NavigationCardOption, NavigationCardSize, NavigationCardTheme } from "@/shared/types/components/navigation-card.types";

export interface NavigationCardToggleGroupProps<T extends string = string> {
  options: NavigationCardOption<T>[];
  activeTab: T;
  onNavigate: (value: T) => void;
  className?: string;
  theme?: NavigationCardTheme;
  size?: NavigationCardSize;
  ariaLabel?: string;
}