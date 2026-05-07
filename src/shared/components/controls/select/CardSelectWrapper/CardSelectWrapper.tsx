import React, { useCallback } from "react";
import clsx from "clsx";
import styles from "./CardSelectWrapper.module.scss";
import { CardSelectWrapperProps } from "./types";

const CardSelectWrapper: React.FC<CardSelectWrapperProps> = ({
  id,
  isSelected,
  onToggle,
  children,
  className,
  checkboxPosition = "top-right",
  accentColor = "indigo",
  borderWidth = 2,
  showBorderOnHover = true,
  ariaLabel,
}) => {

  const handleToggle = useCallback((e: React.MouseEvent | React.KeyboardEvent) => {
    if (e.type === 'click') {
      const target = (e as React.MouseEvent).target as HTMLElement;
      const isCheckboxArea = target.closest(`.${styles.checkboxContainer}`);
      const isInteractive = target.closest('a, button, input:not([type="checkbox"]), select, textarea');

      if (isInteractive && !isCheckboxArea) {
        return;
      }
    }

    if (e.type === 'keydown') {
      const keyEvent = e as React.KeyboardEvent;
      if (keyEvent.key !== 'Enter' && keyEvent.key !== ' ') {
        return;
      }
      e.preventDefault();
    }
    onToggle(id);
  }, [id, onToggle]);

  return (
    <div
      className={clsx(
        styles.wrapper,
        styles[`position-${checkboxPosition}`],
        styles[`accent-${accentColor}`],
        styles[`border-${borderWidth}`],
        {
          [styles.selected]: isSelected,
          [styles.hoverBorder]: showBorderOnHover,
        },
        className
      )}
      onClick={handleToggle}
      onKeyDown={handleToggle}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      aria-label={ariaLabel || `Selecionar item ${id}`}
    >
      <div className={styles.checkboxContainer}>
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => { }}
          className={styles.checkboxInput}
          tabIndex={-1}
          aria-hidden="true"
        />
        <span className={clsx(styles.checkboxCustom, { [styles.checked]: isSelected })}>
          <svg className={styles.checkIcon} width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path
              className={styles.checkPath}
              d="M4 9L7.5 12.5L14 6"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>

      <div className={styles.content}>
        {children}
      </div>

      {isSelected && <div className={styles.selectedOverlay} />}
    </div>
  );
};

export default CardSelectWrapper;