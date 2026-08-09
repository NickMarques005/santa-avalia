import clsx from "clsx";
import styles from "./RequiredFieldLabel.module.scss";
import { RequiredFieldLabelProps } from "./types";

const RequiredFieldLabel = ({
  htmlFor,
  children,
  required = false,
  requiredColor,
  className,
}: RequiredFieldLabelProps) => {
  return (
    <label htmlFor={htmlFor} className={clsx(styles.label, className)}>
      {children}
      {required && (
        <>
          <span
            className={styles.asterisk}
            style={requiredColor ? { color: requiredColor } : undefined}
            aria-hidden="true"
          >
            {" "}
            *
          </span>
          <span className={styles.srOnly}> (obrigatório)</span>
        </>
      )}
    </label>
  );
};

export default RequiredFieldLabel;
