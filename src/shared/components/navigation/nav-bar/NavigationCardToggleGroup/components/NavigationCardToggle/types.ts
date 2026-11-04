import { NavigationCardOption, NavigationCardSize, NavigationCardTheme } from "@/shared/types/components/navigation-card.types";


export interface NavigationCardToggleProps<T extends string = string> {
  option: NavigationCardOption<T>;
  isActive: boolean;
  onClick: () => void;
  theme?: NavigationCardTheme;
  size?: NavigationCardSize;
}
