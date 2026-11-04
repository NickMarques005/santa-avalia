import styles from "./ToggleGroup.module.scss";
import clsx from "clsx";
import type { ToggleGroupProps } from "./types";

const ToggleGroup = <T extends string | number | boolean>({
  options,
  value,
  onChange,
  buttonStyle,
  containerClassName,
  toggleClassName,
  variant = "default",
  scheme = "primary",
}: ToggleGroupProps<T>) => {
  return (
    <div
      className={clsx(
        styles.container,
        scheme === "admin" && styles.schemeAdmin,
        containerClassName,
      )}
      role="tablist"
      aria-label="Toggle group"
    >
      {options.map((option) => {
        const isActive = value === option.value;
        const btnAria =
          option.ariaLabel || option.label || String(option.value);

        return (
          <button
            key={String(option.value)}
            aria-label={btnAria}
            aria-pressed={isActive}
            role="tab"
            onClick={() => onChange(option.value)}
            className={clsx(
              styles.toggleButton,
              variant !== "default" && styles[`${variant}Toggle`],
              toggleClassName,
              isActive && styles.toggleButtonActive,
            )}
            style={buttonStyle}
            type="button"
          >
            {option.icon && (
              <span className={styles.iconWrap}>
                {<option.icon size={20} color={"currentColor"} />}
              </span>
            )}
            {option.label && (
              <span className={styles.label}>{option.label}</span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default ToggleGroup;
