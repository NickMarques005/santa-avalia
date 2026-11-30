import React from "react";
import clsx from "clsx";
import styles from "./SelectableCard.module.scss";
import { SelectableCardProps } from "./types";
import { LuCheck } from "react-icons/lu";

const SelectableCard: React.FC<SelectableCardProps> = ({
  selected,
  onSelect,
  title,
  description,
  badge,
  disabled = false,
  className,
  selectedClassName,
  selectedCheckboxClassName,
  selectedBadgeClassName,
  checkIcon: CheckIcon = LuCheck,
  checkIconSize = 14,
}) => {
  const handleClick = () => {
    if (!disabled) {
      onSelect();
    }
  };
  return (
    <button
      type="button"
      className={clsx(
        styles.card,
        selected && selectedClassName,
        selected && styles.selected,
        disabled && styles.disabled,
        className,
      )}
      onClick={handleClick}
      disabled={disabled}
    >
      {/* Checkbox */}
      <div
        className={clsx(
          styles.checkbox,
          selected && selectedCheckboxClassName,
          selected && styles.checked,
        )}
      >
        {selected && CheckIcon && (
          <CheckIcon size={checkIconSize} color="white" />
        )}
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.leftContent}>
          <span className={styles.title}>{title}</span>
          {description && <p className={styles.description}>{description}</p>}
        </div>
        <div className={styles.rightContent}>
          <div
            className={clsx(
              styles.badgeContainer,
              selected && selectedBadgeClassName,
            )}
          >
            {badge && (
              <span
                className={clsx(
                  styles.badge,
                  !(selected && selectedBadgeClassName) && "theme-text-muted",
                )}
              >
                {badge}
              </span>
            )}
          </div>
        </div>
      </div>
    </button>
  );
};

export default SelectableCard;
