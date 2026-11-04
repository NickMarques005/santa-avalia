import React from "react";
import clsx from "clsx";
import styles from "./NavigationCardToggle.module.scss";
import { NavigationCardToggleProps } from "./types";

function NavigationCardToggle<T extends string>({
  option,
  isActive,
  onClick,
  theme = "light",
  size = "default",
}: NavigationCardToggleProps<T>) {
  const Icon = option.icon;
  const hasIllustration = Boolean(option.illustration);

  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      className={clsx(styles.card, isActive && styles.cardActive)}
      data-theme={theme}
      data-size={size}
      style={{ "--card-color": option.color } as React.CSSProperties}
      onClick={onClick}
    >
      <div className={styles.textBlock}>
        <span className={styles.label}>{option.label}</span>
        {option.count !== undefined && <span className={styles.count}>{option.count}</span>}
      </div>

      {hasIllustration ? (
        <span className={styles.illustrationWrap}>
          <img
            src={option.illustration as string}
            alt=""
            className={styles.illustrationImg}
          />
        </span>
      ) : (
        Icon && (
          <span className={styles.iconWrap}>
            <Icon size={20} />
          </span>
        )
      )}
    </button>
  );
}

export default NavigationCardToggle;
