import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import Tooltip from "@mui/material/Tooltip";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./MenuTabBar.module.scss";
import { MenuTabBarProps, MenuTabKey } from "./types";

export function MenuTabBar<Key extends MenuTabKey>({
  options,
  activeKey,
  onChange,
  className,
  size = "md",
  activeColor = "#d12a30",
}: MenuTabBarProps<Key>) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Map<Key, HTMLButtonElement | null>>(new Map());
  const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false });

  const recompute = () => {
    const container = containerRef.current;
    if (!container) return;
    const activeEl = itemRefs.current.get(activeKey);
    if (!activeEl) {
      setIndicator((s) => ({ ...s, visible: false }));
      return;
    }
    const cRect = container.getBoundingClientRect();
    const r = activeEl.getBoundingClientRect();
    const left = Math.round(r.left - cRect.left + container.scrollLeft);
    const width = Math.round(r.width);
    setIndicator({ left, width, visible: true });
  };

  useEffect(() => {
    recompute();
    const ro = new ResizeObserver(() => recompute());
    if (containerRef.current) ro.observe(containerRef.current);

    // observe each item
    itemRefs.current.forEach((el) => el && ro.observe(el));
    window.addEventListener("resize", recompute);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", recompute);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeKey, options, size]);

  // cleanup entries when options change
  useEffect(() => {
    const keys = new Set(options.map((o) => o.key));
    Array.from(itemRefs.current.keys()).forEach((k) => {
      if (!keys.has(k)) itemRefs.current.delete(k);
    });
    recompute();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options]);

  const iconSize = size === "md" ? 26 : size === "lg" ? 28 : 24;
  const inactiveColor = "#6b6b6b";

  return (
    <div
      ref={containerRef}
      className={clsx(styles.menuTabBar, styles[size], className)}
      role="tablist"
      aria-orientation="horizontal"
      style={{ ["--tab-accent" as string]: activeColor }}
    >
      {options.map((opt) => {
        const isActive = opt.key === activeKey;
        const iconName = isActive && opt.iconActive ? opt.iconActive : opt.icon;
        return (
          <Tooltip key={String(opt.key)} title={opt.name ?? ""} placement="bottom">
            <button
              ref={(el) => { itemRefs.current.set(opt.key, el); /* <- important: block body returns void */ }}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={opt.ariaLabel ?? opt.name}
              className={clsx(styles.tabButton, isActive && styles.active)}
              onClick={() => onChange(opt.key)}
            >
              {iconName ? (
                <BaseIcon name={iconName} size={iconSize} color={isActive ? activeColor : inactiveColor} />
              ) : (
                <span className={styles.dot} />
              )}
            </button>
          </Tooltip>
        );
      })}

      {/* Indicator */}
      <div
        className={clsx(styles.indicator, indicator.visible ? styles.visible : "")}
        style={{
          transform: `translateX(${indicator.left}px)`,
          width: indicator.width ? `${indicator.width}px` : undefined,
        }}
        aria-hidden
      />
    </div>
  );
}

export default MenuTabBar;