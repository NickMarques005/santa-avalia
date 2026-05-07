import { MenuTabKey, MenuTabOption } from "@/shared/components/navigation/tab/MenuTabBar/types";
import { useMemo } from "react";
import { matchPath, useLocation } from "react-router-dom";

export function useActiveTabFromPath<Key extends MenuTabKey>(
  options: MenuTabOption<Key>[],
  matchEnd = false,
): Key | null {
  const { pathname } = useLocation();
  return useMemo(() => {
    for (const opt of options) {
      if (!opt.path) continue;
      if (matchPath({ path: opt.path, end: matchEnd }, pathname))
        return opt.key;
    }
    return null;
  }, [pathname, options, matchEnd]);
}
