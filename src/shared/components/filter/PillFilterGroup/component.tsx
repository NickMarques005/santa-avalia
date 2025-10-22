import React from "react";
import { FilterOption } from "@/shared/types/components/filter.types";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./PillFilterGroup.module.scss";
import clsx from "clsx";
import HorizontalScrollSlider from "../../slider/HorizontalScrollSlider/component";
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

  const getIconColor = (option: FilterOption<T>, isActive: boolean) => {
    if (!showIcons || !option.icon) return undefined;

    switch (variant) {
      case "category":
      case "red":
        return isActive ? "#fff" : "#666";
      case "filled-black":
        return isActive ? "#fff" : "#333";
      case "outlined":
        return isActive ? "#d32f2f" : "#666";
      default:
        return isActive ? "#fff" : "#5f5f5f";
    }
  };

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
        styles[size],               // aplica a classe de tamanho
        { [styles.noSlider]: !hasSlider },
        className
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
                <BaseIcon
                  name={option.icon}
                  size={iconSize}
                  color={getIconColor(option, isActive)}
                />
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