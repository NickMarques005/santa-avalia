import React from "react";
import clsx from "clsx";
import styles from "./NavigationCardToggle.module.scss";
import { NavigationCardToggleProps } from "./types";

function NavigationCardToggle<T extends string>({
  option,
  isActive,
  onClick,
  theme = "light",
}: NavigationCardToggleProps<T>) {
  const Icon = option.icon;

  const visual = option.illustration
    ? option.illustration(isActive)
    : Icon && <Icon size={20} />;

  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      className={clsx(styles.card, isActive && styles.cardActive)}
      data-theme={theme}
      style={{ "--card-color": option.color } as React.CSSProperties}
      onClick={onClick}
    >
      <div className={styles.textBlock}>
        <span className={styles.label}>{option.label}</span>
      </div>

      {visual && <span className={styles.iconWrap}>{visual}</span>}
    </button>
  );
}

export default NavigationCardToggle;
