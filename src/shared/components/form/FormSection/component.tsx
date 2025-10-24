import React from "react";
import classNames from "classnames";
import styles from "./FormSection.module.scss";
import { FormSectionProps } from "./types";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import BaseDivider from "@/shared/components/divider/BaseDivider";

const FormSection: React.FC<FormSectionProps> = ({
  title,
  description,
  children,
  className,
  groupIcon,
  groupIconSize = 18,
  groupIconColor = "#666",
  hasDivider = false,
  headerSmallContent,
  headerClassName,
  contentClassName,
}) => {
  const renderIcon = () => {
    if (!groupIcon) return null;
    if (typeof groupIcon === "string") {
      return <BaseIcon name={groupIcon} size={groupIconSize} color={groupIconColor} />;
    }
    return groupIcon;
  };

  const hasHeader = title || description || headerSmallContent;

  return (
    <section className={classNames(styles.section, className)}>
      {hasHeader && (
        <>
          <header className={classNames(styles.header, headerClassName)}>
            <div className={styles.headerLeft}>
              {title && (
                <h3 className={styles.title}>
                  <span className={styles.titleWrapper}>
                    {renderIcon()}
                    <span className={styles.titleText}>{title}</span>
                  </span>
                </h3>
              )}
              {description && <p className={styles.description}>{description}</p>}
            </div>

            {headerSmallContent && (
              <div className={styles.headerRight} aria-hidden={false}>
                {headerSmallContent}
              </div>
            )}
          </header>

          {hasDivider && <BaseDivider margin="0" />}
        </>
      )}

      <div className={classNames(styles.content, contentClassName)}>{children}</div>
    </section>
  );
};

export default FormSection;