import styles from "./AuthCheckbox.module.scss";
import { AuthCheckboxProps } from "./types";
import clsx from "clsx";

const AuthCheckbox: React.FC<AuthCheckboxProps> = ({
  id,
  label,
  checked,
  onChange,
  isAdmin = false,
  disabled = false,
}) => {
  const containerClass = clsx(styles.checkboxContainer, {
    [styles.disabled]: disabled,
  });

  const checkboxClass = clsx(styles.hiddenCheckbox, {
    [styles.checkedAdmin]: checked && isAdmin,
    [styles.checkedUser]: checked && !isAdmin,
  });

  return (
    <label htmlFor={id} className={containerClass}>
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
        className={checkboxClass}
      />
      <span className={styles.label}>{label}</span>
    </label>
  );
};

export default AuthCheckbox;
