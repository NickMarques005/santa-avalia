// src/shared/hooks/navigation/useMenuTabNavigation.ts
import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, matchPath } from "react-router-dom";
import { MenuTabKey, MenuTabOption } from "@/shared/components/navigation/tab/MenuTabBar/types";

export type RouteMap<Key extends MenuTabKey> = Partial<Record<Key, string | string[]>>;

function normalizePath(p: string) {
  if (p === "/") return p;
  return p.replace(/\/+$/, "");
}

function resolveFirstPath(value: string | string[]): string | undefined {
  if (Array.isArray(value)) return value.find(Boolean);
  return value || undefined;
}

export interface UseMenuTabNavigationOptions<Key extends MenuTabKey> {
  options: MenuTabOption<Key>[];
  routeMap?: RouteMap<Key>;
  controlledActiveKey?: Key | null;
  onChange?: (k: Key) => void;
  replace?: boolean;
  matchEnd?: boolean;
}

export interface UseMenuTabNavigationReturn<Key extends MenuTabKey> {
  activeKey: Key | null;
  handleTabChange: (k: Key) => void;
}

export function useMenuTabNavigation<Key extends MenuTabKey = MenuTabKey>({
  options,
  routeMap = {} as RouteMap<Key>,
  controlledActiveKey = null,
  onChange,
  replace = false,
  matchEnd = false,
}: UseMenuTabNavigationOptions<Key>): UseMenuTabNavigationReturn<Key> {
  const navigate = useNavigate();
  const location = useLocation();

  /**
   * Constrói a lista de padrões para matchPath.
   * Fonte 1: opt.path (preferencial)
   * Fonte 2: routeMap[key] (fallback externo)
   */
  const patterns = useMemo(() => {
    const arr: Array<{ key: Key; pattern: string }> = [];

    options.forEach((opt) => {
      if (opt.path) {
        arr.push({ key: opt.key, pattern: normalizePath(opt.path) });
        return;
      }
      const mapped = routeMap[opt.key];
      if (!mapped) return;
      if (Array.isArray(mapped)) {
        mapped.forEach((p) => {
          if (p) arr.push({ key: opt.key, pattern: normalizePath(p) });
        });
      } else {
        arr.push({ key: opt.key, pattern: normalizePath(mapped) });
      }
    });

    return arr;
  }, [options, routeMap]);

  const inferredFromLocation = useMemo(() => {
    const pathname = normalizePath(location.pathname);
    for (const { key, pattern } of patterns) {
      if (matchPath({ path: pattern, end: matchEnd }, pathname)) return key;
    }
    return null as Key | null;
  }, [location.pathname, patterns, matchEnd]);

  const [localActive, setLocalActive] = useState<Key | null>(null);

  // Prioridade: controlledActiveKey → inferredFromLocation → localActive
  const activeKey = (controlledActiveKey ?? inferredFromLocation ?? localActive) as Key | null;

  useEffect(() => {
    if (controlledActiveKey !== null) return;
    setLocalActive(inferredFromLocation ?? null);
  }, [inferredFromLocation, controlledActiveKey]);

  const handleTabChange = (k: Key) => {
    if (controlledActiveKey === null) setLocalActive(k);
    onChange?.(k);

    // Fonte 1: path da própria option
    const opt = options.find((o) => o.key === k);
    if (opt?.path) {
      navigate(normalizePath(opt.path), { replace });
      return;
    }

    // Fonte 2: routeMap como fallback
    const mapped = routeMap[k];
    if (!mapped) return;
    const chosen = resolveFirstPath(mapped);
    if (!chosen) return;
    navigate(normalizePath(chosen), { replace });
  };

  return { activeKey, handleTabChange };
}