import React from "react";
import classNames from "classnames";
import styles from "./ContentGroup.module.scss";
import type { ContentGroupProps } from "./types";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
const ContentGroup: React.FC<ContentGroupProps> = ({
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
  titleContent
}) => {
  const renderIcon = () => {
    if (!groupIcon) return null;
    if (typeof groupIcon === "string") {
      return groupIcon && <groupIcon size={groupIconSize} color="#666" />;
    }
    return groupIcon;
  };
  return <div className={classNames(styles.group, className)}>
      {/* header row: left = title/label, right = smallContent */}
      <div className={styles.headerRow}>
        <div className={styles.headerLeft}>
          {title && !label && <div className={styles.title}>
              <span className={styles.titleWrapper}>
                {renderIcon()}
                <span className={styles.titleText}>{title}</span>
                {titleContent}
              </span>
            </div>}

          {label && <label htmlFor={htmlFor} className={styles.label}>
              <span className={styles.labelWrapper}>
                {renderIcon()}
                <span className={styles.labelText}>{label}</span>
              </span>
            </label>}

          {description && <div className={styles.descriptionInline}>{description}</div>}
        </div>

        {smallContent ? <div className={styles.smallContent} aria-hidden={false}>
            {smallContent}
          </div> : null}
      </div>

      {hasDivider && <BaseDivider margin="0" />}

      <div className={styles.control}>{children}</div>
    </div>;
};
export default ContentGroup;