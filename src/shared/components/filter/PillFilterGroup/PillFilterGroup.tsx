import React from "react";
import styles from "./PillFilterGroup.module.scss";
import clsx from "clsx";
import HorizontalScrollSlider from "../../media/slider/HorizontalScrollSlider/HorizontalScrollSlider";
import { PillFilterGroupProps } from "./types";

function PillFilterGroup<T extends string>({
  options,
  selected,
  onChange,
  variant = "default",
  className = "",
  showIcons = false,
  iconSize = 16,
  hasSlider = true,
  size = "md",
}: PillFilterGroupProps<T>) {
  const handleKey = (e: React.KeyboardEvent<HTMLButtonElement>, value: T) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onChange(value);
    }
  };
  const content = (
    <div
      className={clsx(
        styles.filtersContainer,
        styles[size],
        {
          [styles.noSlider]: !hasSlider,
        },
        className,
      )}
      role="list"
      aria-label="Filtro de categorias"
    >
      {options.map((option) => {
        const isActive = selected === option.value;
        return (
          <button
            key={String(option.value)}
            type="button"
            role="listitem"
            aria-pressed={isActive}
            title={option.label}
            className={clsx(styles.filterButton, styles[variant], {
              [styles.active]: isActive,
            })}
            onClick={() => onChange(option.value)}
            onKeyDown={(e) => handleKey(e, option.value)}
          >
            {showIcons && option.icon && (
              <span className={styles.iconWrap} aria-hidden>
                {option.icon && (
                  <option.icon size={iconSize} color="currentColor" />
                )}
              </span>
            )}
            <span className={styles.label}>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
  if (hasSlider) {
    return <HorizontalScrollSlider>{content}</HorizontalScrollSlider>;
  }
  return content;
}

export default PillFilterGroup;
