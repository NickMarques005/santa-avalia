import React from "react";
import clsx from "clsx";
import styles from "./DefaultSelectWrapper.module.scss";
import { DefaultSelectWrapperProps } from "./types";

const DefaultSelectWrapper: React.FC<DefaultSelectWrapperProps> = ({
  id,
  isSelected,
  onToggle,
  children,
  className,
  checkboxPosition = "top-right",
  accentColor = "indigo",
  ariaLabel,
}) => {
  const handleClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('a, button, input, select, textarea')) {
      return;
    }
    onToggle(id);
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    onToggle(id);
  };

  return (
    <div
      className={clsx(
        styles.wrapper,
        styles[`position-${checkboxPosition}`],
        styles[`accent-${accentColor}`],
        { [styles.selected]: isSelected },
        className
      )}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
    >
      <div className={styles.checkboxContainer}>
        <label className={clsx(styles.checkboxLabel, { [styles.disabled]: false })}>
          <input
            type="checkbox"
            checked={isSelected}
            onChange={handleCheckboxChange}
            onClick={(e) => e.stopPropagation()}
            className={styles.checkboxInput}
            aria-label={ariaLabel || `Selecionar item ${id}`}
          />
          <span className={clsx(styles.checkboxCustom, { [styles.checked]: isSelected })}>
            <svg className={styles.checkIcon} width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                className={styles.checkPath}
                d="M3.5 8L6.5 11L12.5 5"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </label>
      </div>

      <div className={styles.content}>
        {children}
      </div>
    </div>
  );
};

export default DefaultSelectWrapper;