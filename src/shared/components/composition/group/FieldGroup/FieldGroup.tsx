import React from "react";
import classNames from "classnames";
import styles from "./FieldGroup.module.scss";
import { FieldGroupProps } from "./types";
import RequiredBadge from "@/shared/components/composition/label/RequiredBadge";

// Bloco leve "label + conteúdo" para campos soltos e subseções curtas dentro
// de forms/painéis
const FieldGroup: React.FC<FieldGroupProps> = ({
  label,
  htmlFor,
  required = false,
  requiredColor,
  hint,
  children,
  className,
  labelClassName,
  contentClassName,
  spacing = "none",
}) => {
  return (
    <div
      className={classNames(
        styles.group,
        spacing === "sm" && styles.spacingSm,
        spacing === "md" && styles.spacingMd,
        className,
      )}
    >
      {label && (
        <label htmlFor={htmlFor} className={classNames(styles.label, labelClassName)}>
          {label}
          {required && (
            <>
              {" "}
              <RequiredBadge color={requiredColor} />
            </>
          )}
        </label>
      )}

      <div className={classNames(styles.content, contentClassName)}>{children}</div>

      {hint && <span className={styles.hint}>{hint}</span>}
    </div>
  );
};

export default FieldGroup;
