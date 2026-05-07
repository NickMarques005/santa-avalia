// src/shared/components/navigation/tab/AppMainMenuTabBar/AppMainMenuTabBar.tsx
import { RouteMap, useMenuTabNavigation } from "@/shared/hooks/navigation/tabs/useMenuTabNavigation";
import MenuTabBar from "../MenuTabBar";
import { MenuTabKey } from "../MenuTabBar/types";
import { AppMainMenuTabBarProps } from "./types";

export default function AppMainMenuTabBar<Key extends MenuTabKey = MenuTabKey>({
  options,
  routeMap = {} as RouteMap<Key>,
  controlledActiveKey = null,
  onChange,
  size = "md",
  activeColor = "#d12a30",
  replace = false,
  matchEnd = false,
}: AppMainMenuTabBarProps<Key>) {
  const { activeKey, handleTabChange } = useMenuTabNavigation({
    options,
    routeMap,
    controlledActiveKey,
    onChange,
    replace,
    matchEnd,
  });

  return (
    <MenuTabBar
      options={options}
      activeKey={(activeKey ?? undefined) as Key}
      onChange={handleTabChange}
      size={size}
      activeColor={activeColor}
    />
  );
}