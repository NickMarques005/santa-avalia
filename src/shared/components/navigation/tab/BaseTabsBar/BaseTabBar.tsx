import clsx from "clsx";
import styles from "./BaseTabsBar.module.scss";
import { BaseTabsBarProps } from "./types";

export default function BaseTabsBar<T extends string>({
  tabs,
  activeTab,
  onTabChange,
  variant = "default",
  compact = false,
  tabbarWrapperClassName,
  tabbarClassName,
}: BaseTabsBarProps<T>) {
  // helpers de cores por variant (fallbacks)
  const iconColor = (isActive: boolean) => {
    if (variant === "light")
      return isActive ? "#ffffff" : "rgba(255,255,255,0.7)";
    if (variant === "dark")
      return isActive ? "#ffffff" : "rgba(255,255,255,0.8)";
    if (variant === "subtle") return isActive ? "#d64545" : "#666666";
    // default (vermelho theme)
    return isActive ? "#d62828" : "#7a7a7a";
  };
  return (
    <div
      className={clsx(
        styles.tabsWrapper,
        styles[variant],
        compact && styles.compact,
        tabbarWrapperClassName,
      )}
    >
      <div className={clsx(styles.tabsContainer, tabbarClassName)}>
        {tabs.map((tab) => {
          const isActive = tab.value === activeTab;
          return (
            <button
              key={tab.value}
              className={`${styles.tabButton} ${isActive ? styles.active : ""} ${styles[`${variant}Button`] ?? ""}`}
              onClick={() => onTabChange(tab.value)}
              aria-current={isActive ? "true" : undefined}
              type="button"
            >
              {tab.icon && (
                <tab.icon
                  color={iconColor(isActive)}
                  size={18}
                  className={styles.icon}
                />
              )}
              <span className={styles.label}>{tab.label}</span>
              {tab.count !== undefined && (
                <span className={styles.count}>{tab.count}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}