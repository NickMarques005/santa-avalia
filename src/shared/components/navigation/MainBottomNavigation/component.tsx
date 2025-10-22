import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, matchPath } from "react-router-dom";
import BaseIcon from "../../icon/BaseIcon";
import styles from "./MainBottomNavigation.module.scss";
import { MainBottomNavigationProps } from "./types";
import { MenuTabKey } from "../../tab/MenuTabBar/types";

type RouteMap<Key extends MenuTabKey> = Partial<Record<Key, string | string[]>>;

function normalizePath(p: string) {
  if (p === "/") return p;
  return p.replace(/\/+$/, "");
}

export default function MainBottomNavigation<Key extends MenuTabKey = MenuTabKey>({
  options,
  routeMap = {} as RouteMap<Key>,
  controlledActiveKey = null,
  onChange,
  activeColor = "#d12a30",
  inactiveColor = "#666",
  replace = false,
  matchEnd = false,
}: MainBottomNavigationProps<Key>) {
  const navigate = useNavigate();
  const location = useLocation();

  const patterns = useMemo(() => {
    const arr: Array<{ key: Key; pattern: string }> = [];
    (Object.keys(routeMap) as Key[]).forEach((k) => {
      const v = routeMap[k];
      if (!v) return;
      if (Array.isArray(v)) {
        v.forEach((p) => {
          if (p) arr.push({ key: k, pattern: normalizePath(p) });
        });
      } else {
        arr.push({ key: k, pattern: normalizePath(v) });
      }
    });
    return arr;
  }, [routeMap]);

  const inferredFromLocation = useMemo(() => {
    const pathname = normalizePath(location.pathname);
    for (const { key, pattern } of patterns) {
      const matched = matchPath({ path: pattern, end: matchEnd }, pathname);
      if (matched) return key;
    }
    return null as Key | null;
  }, [location.pathname, patterns, matchEnd]);

  const [localActive, setLocalActive] = useState<Key | null>(null);
  const activeKey = (controlledActiveKey ?? inferredFromLocation ?? localActive) as Key | null;

  useEffect(() => {
    if (controlledActiveKey !== null) return;
    setLocalActive(inferredFromLocation ?? null);
  }, [inferredFromLocation, controlledActiveKey]);

  const handleNavClick = (k: Key) => {
    if (controlledActiveKey === null) setLocalActive(k);
    onChange?.(k);

    const targetPaths = routeMap[k];
    if (!targetPaths) return;

    if (Array.isArray(targetPaths)) {
      const chosen = targetPaths.find((p) => Boolean(p));
      if (!chosen) return;
      const normalized = normalizePath(chosen);
      if (replace) navigate(normalized, { replace: true });
      else navigate(normalized);
    } else {
      const normalized = normalizePath(targetPaths);
      if (replace) navigate(normalized, { replace: true });
      else navigate(normalized);
    }
  };

  const gridStyle = { gridTemplateColumns: `repeat(${options.length}, 1fr)` };

  return (
    <div className={"nav-bottom-fixed-wrapper"}>
      <nav className={styles.bottomNav} style={gridStyle} role="navigation" aria-label="Navegação inferior">
        {options.map((opt) => {
          const isActive = activeKey === opt.key;
          const iconName = isActive && opt.iconActive ? opt.iconActive : opt.icon;
          const color = isActive ? activeColor : inactiveColor;

          return (
            <button
              key={String(opt.key)}
              onClick={() => handleNavClick(opt.key)}
              className={`${styles.navItem} ${isActive ? "active" : ""}`}
              aria-label={opt.ariaLabel || opt.name}
              aria-current={isActive ? "page" : undefined}
              type="button"
            >
              {iconName && <BaseIcon name={iconName} size={24} color={color} />}
              {opt.name && (
                <span className={styles.label} style={{ color }}>
                  {opt.name}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
