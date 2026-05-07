import { MenuTabKey } from "../MenuTabBar/types";
export interface AppMainMenuTabBarProps<Key extends MenuTabKey = MenuTabKey> {
  options: Array<{
    key: Key;
    name?: string;
    ariaLabel?: string;
    icon?: ReactNode;
    iconActive?: ReactNode;
  }>;
  routeMap?: Partial<Record<Key, string | string[]>>;
  controlledActiveKey?: Key | null;
  onChange?: (k: Key) => void;
  size?: "md" | "lg" | "xs";
  activeColor?: string;
  replace?: boolean;
  matchEnd?: boolean;
}