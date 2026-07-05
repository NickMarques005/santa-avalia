import React from "react";
import classNames from "classnames";
import styles from "./ContentSection.module.scss";
import { ContentSectionProps } from "./types";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";

const ContentSection: React.FC<ContentSectionProps> = ({
  title,
  description,
  children,
  className,
  groupIcon: GroupIcon,
  groupIconSize = 18,
  groupIconColor = "currentColor",
  showIconWrapper = false,
  hasDivider = false,
  headerSmallContent,
  headerClassName,
  contentClassName,
}) => {
  const renderIcon = () => {
    if (!GroupIcon) return null;
    return showIconWrapper ? (
      <div className={styles.iconWrapper}>
        <GroupIcon size={groupIconSize} color={groupIconColor} />
      </div>
    ) : (
      <GroupIcon size={groupIconSize} color={groupIconColor} />
    );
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
              {description && (
                <p className={styles.description}>{description}</p>
              )}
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

      <div className={classNames(styles.content, contentClassName)}>
        {children}
      </div>
    </section>
  );
};

export default ContentSection;
