// src/shared/components/form/FormGroup.tsx
import React from "react";
import classNames from "classnames";
import styles from "./FormGroup.module.scss";
import type { FormGroupProps } from "./types";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import BaseDivider from "@/shared/components/divider/BaseDivider";

const FormGroup: React.FC<FormGroupProps> = ({
  title,
  label,
  htmlFor,
  description,
  children,
  className,
  groupIcon,
  groupIconSize = 16,
  hasDivider = true,
  smallContent,
}) => {
  const renderIcon = () => {
    if (!groupIcon) return null;
    if (typeof groupIcon === "string") {
      return <BaseIcon name={groupIcon} size={groupIconSize} color="#666" />;
    }
    return groupIcon;
  };

  return (
    <div className={classNames(styles.group, className)}>
      {/* header row: left = title/label, right = smallContent */}
      <div className={styles.headerRow}>
        <div className={styles.headerLeft}>
          {title && !label && (
            <div className={styles.title}>
              <span className={styles.titleWrapper}>
                {renderIcon()}
                <span className={styles.titleText}>{title}</span>
              </span>
            </div>
          )}

          {label && (
            <label htmlFor={htmlFor} className={styles.label}>
              <span className={styles.labelWrapper}>
                {renderIcon()}
                <span className={styles.labelText}>{label}</span>
              </span>
            </label>
          )}

          {description && <div className={styles.descriptionInline}>{description}</div>}
        </div>

        {smallContent ? (
          <div className={styles.smallContent} aria-hidden={false}>
            {smallContent}
          </div>
        ) : null}
      </div>

      {hasDivider && <BaseDivider margin="0" />}

      <div className={styles.control}>{children}</div>
    </div>
  );
};

export default FormGroup;