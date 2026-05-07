import { IconType } from "react-icons";
import { MenuTabKey } from "../../tab/MenuTabBar/types";
export interface MainBottomNavigationProps<Key extends MenuTabKey = MenuTabKey> {
  options: Array<{
    key: Key;
    name?: string;
    ariaLabel?: string;
    icon?: IconType;
    iconActive?: IconType;
    path?: string;
  }>;
  routeMap?: Partial<Record<Key, string | string[]>>;
  controlledActiveKey?: Key | null;
  onChange?: (k: Key) => void;
  activeColor?: string;
  inactiveColor?: string;
  replace?: boolean;
  matchEnd?: boolean;
}