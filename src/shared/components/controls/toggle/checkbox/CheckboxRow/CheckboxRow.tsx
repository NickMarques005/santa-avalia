import clsx from "clsx";
import styles from "./CheckboxRow.module.scss";
import { CheckboxRowProps } from "./types";

const CheckboxRow: React.FC<CheckboxRowProps> = ({
  id,
  label,
  hint,
  checked,
  onChange,
  variant = "default",
  disabled = false,
}) => {
  return (
    <label
      htmlFor={id}
      className={clsx(
        styles.checkboxRow,
        styles[variant],
        checked && styles.checked,
        disabled && styles.disabled,
      )}
    >
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
        className={styles.hiddenInput}
      />

      <span className={styles.box} aria-hidden="true">
        <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
          <polyline
            points="1,4 3.8,7 9,1"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      <span className={styles.textGroup}>
        <span className={styles.label}>{label}</span>
        {hint && <span className={styles.hint}>{hint}</span>}
      </span>
    </label>
  );
};

export default CheckboxRow;