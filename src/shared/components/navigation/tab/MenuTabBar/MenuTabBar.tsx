// src/shared/components/navigation/tab/MenuTabBar/MenuTabBar.tsx
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import clsx from "clsx";
import Tooltip from "@mui/material/Tooltip";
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
  const itemRefs = useRef<Map<Key, HTMLElement | null>>(new Map());
  const [indicator, setIndicator] = useState({
    left: 0,
    width: 0,
    visible: false,
  });
  const location = useLocation();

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
    itemRefs.current.forEach((el) => el && ro.observe(el));
    window.addEventListener("resize", recompute);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", recompute);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeKey, options, size, location.pathname]);

  useEffect(() => {
    const keys = new Set(options.map((o) => o.key));
    Array.from(itemRefs.current.keys()).forEach((k) => {
      if (!keys.has(k)) itemRefs.current.delete(k);
    });
    recompute();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options]);

  const setRef = (key: Key) => (el: HTMLElement | null) => {
    itemRefs.current.set(key, el);
  };

  const iconSize = size === "md" ? 26 : size === "lg" ? 28 : 24;
  const inactiveColor = "#6b6b6b";

  const sharedProps = (opt: (typeof options)[number], isActive: boolean) => ({
    "aria-selected": isActive,
    "aria-label": opt.ariaLabel ?? opt.name,
    className: clsx(styles.tabButton, isActive && styles.active),
  });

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
        const Icon = isActive && opt.iconActive ? opt.iconActive : opt.icon;
        const iconEl = Icon ? (
          <Icon
            size={iconSize}
            color={isActive ? activeColor : inactiveColor}
          />
        ) : (
          <span className={styles.dot} />
        );

        const inner = opt.path ? (
          // Renderiza como <a> via Link — semântica correta para navegação
          <Link
            ref={setRef(opt.key) as React.Ref<HTMLAnchorElement>}
            to={opt.path}
            role="tab"
            aria-current={isActive ? "page" : undefined}
            onClick={() => onChange?.(opt.key)}
            {...sharedProps(opt, isActive)}
          >
            {iconEl}
          </Link>
        ) : (
          // Renderiza como <button> para ações sem URL
          <button
            ref={setRef(opt.key) as React.Ref<HTMLButtonElement>}
            type="button"
            role="tab"
            onClick={() => onChange?.(opt.key)}
            {...sharedProps(opt, isActive)}
          >
            {iconEl}
          </button>
        );

        return (
          <Tooltip
            key={String(opt.key)}
            title={opt.name ?? ""}
            placement="bottom"
          >
            {/* Tooltip exige um único filho com ref — o inner já é o elemento correto */}
            {inner}
          </Tooltip>
        );
      })}

      <div
        className={clsx(
          styles.indicator,
          indicator.visible ? styles.visible : "",
        )}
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
