import clsx from "clsx";
import styles from "./UnderlineTabsBar.module.scss";
import { UnderlineTabsBarProps } from "./types";

// Abas discretas sobre uma linha: a ativa ganha a cor de destaque e um traço embaixo.
// Em telas estreitas a lista rola na horizontal em vez de quebrar linha.
export default function UnderlineTabsBar<T extends string>({
  tabs,
  activeTab,
  onTabChange,
  ariaLabel,
  className,
}: UnderlineTabsBarProps<T>) {
  return (
    <div className={clsx(styles.tabs, className)} role="tablist" aria-label={ariaLabel}>
      {tabs.map((tab) => {
        const isActive = tab.value === activeTab;
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={clsx(styles.tab, isActive && styles.active)}
            onClick={() => onTabChange(tab.value)}
          >
            {tab.icon && <tab.icon size={16} aria-hidden />}
            {tab.label}
            {tab.count !== undefined && <span className={styles.count}>{tab.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
