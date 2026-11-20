// src/shared/components/navigation/bottom/MainBottomNavigation/MainBottomNavigation.tsx
import styles from "./MainBottomNavigation.module.scss";
import { MainBottomNavigationProps } from "./types";
import { MenuTabKey } from "../../tab/MenuTabBar/types";
import { RouteMap, useMenuTabNavigation } from "@/shared/hooks/navigation/tabs/useMenuTabNavigation";
import useFloatingObstacle from "@/shared/hooks/ui/drag/useFloatingObstacle";

export default function MainBottomNavigation<
  Key extends MenuTabKey = MenuTabKey,
>({
  options,
  routeMap = {} as RouteMap<Key>,
  controlledActiveKey = null,
  onChange,
  activeColor = "#d12a30",
  inactiveColor = "#666",
  replace = false,
  matchEnd = false,
}: MainBottomNavigationProps<Key>) {
  const { activeKey, handleTabChange } = useMenuTabNavigation({
    options,
    routeMap,
    controlledActiveKey,
    onChange,
    replace,
    matchEnd,
  });

  // Resolve o href para uso no <a> — opt.path tem prioridade, routeMap como fallback
  const getPrimaryHref = (key: Key): string | undefined => {
    const opt = options.find((o) => o.key === key);
    if (opt?.path) return opt.path;
    const mapped = routeMap[key];
    if (!mapped) return undefined;
    return Array.isArray(mapped) ? mapped.find(Boolean) : mapped;
  };

  const gridStyle = {
    gridTemplateColumns: `repeat(${options.length}, 1fr)`,
  };

  // Widgets flutuantes (DraggableFloating) desviam deste elemento.
  const obstacleRef = useFloatingObstacle();

  return (
    <div ref={obstacleRef} className="nav-bottom-fixed-wrapper">
      <nav
        className={styles.bottomNav}
        style={gridStyle}
        role="navigation"
        aria-label="Navegação inferior"
      >
        {options.map((opt) => {
          const isActive = activeKey === opt.key;
          const Icon = isActive && opt.iconActive ? opt.iconActive : opt.icon;
          const color = isActive ? activeColor : inactiveColor;
          const href = getPrimaryHref(opt.key);

          return (
            <a
              key={String(opt.key)}
              href={href}
              onClick={(e) => {
                e.preventDefault();
                handleTabChange(opt.key);
              }}
              className={`${styles.navItem} ${isActive ? "active" : ""}`}
              aria-label={opt.ariaLabel || opt.name}
              aria-current={isActive ? "page" : undefined}
            >
              {Icon && <Icon size={24} color={color} aria-hidden="true" />}
              {opt.name && (
                <span className={styles.label} style={{ color }}>
                  {opt.name}
                </span>
              )}
            </a>
          );
        })}
      </nav>
    </div>
  );
}