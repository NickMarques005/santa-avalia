import styles from "./BaseCheckbox.module.scss";
import { BaseCheckboxProps } from "./types";
import clsx from "clsx";

const BaseCheckbox: React.FC<BaseCheckboxProps> = ({
  id,
  label,
  checked,
  onChange,
  isAdmin = false,
  disabled = false,
  variant = "default",
}) => {
  return (
    <label
      htmlFor={id}
      className={clsx(styles.checkboxContainer, {
        [styles.disabled]: disabled,
        [styles.light]: variant === "light",
      })}
    >
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
        className={styles.hiddenCheckbox}
      />
      <span
        className={clsx(styles.customCheckbox, {
          [styles.checkedAdmin]: checked && isAdmin,
          [styles.checkedUser]: checked && !isAdmin,
        })}
      >
        <span className={styles.checkIcon}>
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <polyline
              points="1,4 3.8,7 9,1"
              stroke="white"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>
      <span className={styles.label}>{label}</span>
    </label>
  );
};

export default BaseCheckbox;
