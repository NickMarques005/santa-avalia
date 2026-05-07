import clsx from "clsx";
import styles from "./BaseChip.module.scss";
import { BaseChipProps } from "./types";

const BaseChip = ({
  label,
  variant = "default",
  size = "sm",
  onClick,
  onRemove,
  leftIcon,
  isActive = false,
  disabled = false,
  className,
}: BaseChipProps) => {
  const Tag = onClick ? "button" : "span";

  return (
    <Tag
      type={onClick ? "button" : undefined}
      className={clsx(
        styles.chip,
        styles[variant],
        styles[size],
        isActive && styles.isActive,
        disabled && styles.disabled,
        onClick && styles.clickable,
        className
      )}
      onClick={!disabled ? onClick : undefined}
      disabled={onClick ? disabled : undefined}
      aria-pressed={onClick ? isActive : undefined}
    >
      {leftIcon && <span className={styles.iconLeft} aria-hidden>{leftIcon}</span>}
      <span className={styles.label}>{label}</span>
      {onRemove && (
        <button
          type="button"
          className={styles.removeBtn}
          onClick={(e) => { e.stopPropagation(); onRemove(); }}
          aria-label={`Remover ${label}`}
          disabled={disabled}
        >
          ×
        </button>
      )}
    </Tag>
  );
};

export default BaseChip;