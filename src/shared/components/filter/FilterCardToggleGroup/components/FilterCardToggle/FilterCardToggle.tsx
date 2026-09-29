import React from "react";
import clsx from "clsx";
import styles from "./FilterCardToggle.module.scss";
import { FilterCardToggleProps } from "./types";

function FilterCardToggle<T extends string>({
  option,
  isActive,
  count,
  onClick,
  theme = "dark",
}: FilterCardToggleProps<T>) {
  const Icon = option.icon;
  const hasIllustration = Boolean(option.illustration);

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
        {count !== undefined && <h2 className={styles.count}>{count}</h2>}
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
            <Icon active={isActive} />
          </span>
        )
      )}
    </button>
  );
}

export default FilterCardToggle;
