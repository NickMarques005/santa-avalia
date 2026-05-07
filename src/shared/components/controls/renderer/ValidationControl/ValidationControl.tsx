import React from "react";
import clsx from "clsx";
import styles from "./ValidationControl.module.scss";
import { ValidationControlProps } from "./types";
import { TbAlertTriangle, TbInfoCircle } from "react-icons/tb";

const ValidationControl: React.FC<ValidationControlProps> = ({
  errors = [],
  warnings = [],
  showErrors = true,
  showWarnings = true,
  className,
}) => {
  const hasErrors = errors.length > 0;
  const hasWarnings = warnings.length > 0;
  if (!hasErrors && !hasWarnings) {
    return null;
  }
  return (
    <div className={clsx(styles.validationContainer, className)}>
      {showErrors && hasErrors && (
        <div className={styles.validationErrors}>
          <div className={styles.validationHeader}>
            <TbAlertTriangle size={16} color="#dc2626" />
            <span className={styles.validationTitle}>
              Problemas encontrados:
            </span>
          </div>
          <ul className={styles.errorList}>
            {errors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      {showWarnings && hasWarnings && (
        <div className={styles.validationWarnings}>
          <div className={styles.validationHeader}>
            <TbInfoCircle size={16} color="#f59e0b" />
            <span className={styles.validationTitle}>Avisos:</span>
          </div>
          <ul className={styles.warningList}>
            {warnings.map((warning, index) => (
              <li key={index}>{warning}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ValidationControl;
