import clsx from "clsx";
import styles from "./PillSelectGroup.module.scss";
import { PillSelectGroupProps } from "./types";

function PillSelectGroup<T extends string = string>({
  options,
  value,
  onChange,
  multiple = false,
  values = [],
  onChangeMultiple,
  size = "md",
  variant = "default",
  disabled = false,
  name,
}: PillSelectGroupProps<T>) {
  const isSelected = (opt: T) =>
    multiple ? values.includes(opt) : value === opt;

  const handleClick = (opt: T, optDisabled?: boolean) => {
    if (disabled || optDisabled) return;
    if (multiple) {
      const next = values.includes(opt)
        ? values.filter((v) => v !== opt)
        : [...values, opt];
      onChangeMultiple?.(next);
    } else {
      onChange?.(opt);
    }
  };

  return (
    <div
      className={clsx(
        styles.group,
        styles[size],
        styles[variant],
        disabled && styles.disabled,
      )}
      role={multiple ? "group" : "radiogroup"}
      aria-label={name}
    >
      {options.map((opt) => {
        const selected = isSelected(opt.value);
        return (
          <button
            key={opt.value}
            type="button"
            role={multiple ? "checkbox" : "radio"}
            aria-checked={selected}
            aria-disabled={disabled || opt.disabled}
            disabled={disabled || opt.disabled}
            className={clsx(
              styles.pill,
              selected && styles.selected,
              (disabled || opt.disabled) && styles.pillDisabled,
            )}
            onClick={() => handleClick(opt.value, opt.disabled)}
          >
            {opt.icon && <span className={styles.icon}>{opt.icon}</span>}
            <span className={styles.label}>{opt.label}</span>
            {opt.description && (
              <span className={styles.desc}>{opt.description}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default PillSelectGroup;
