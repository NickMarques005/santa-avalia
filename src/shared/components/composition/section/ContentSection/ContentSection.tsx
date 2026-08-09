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
  groupIconSize,
  groupIconColor = "currentColor",
  showIconWrapper = false,
  hasDivider = false,
  headerSmallContent,
  headerClassName,
  contentClassName,
  compact = false,
}) => {
  const resolvedIconSize = groupIconSize ?? (compact ? 15 : 18);

  const renderIcon = () => {
    if (!GroupIcon) return null;
    return showIconWrapper ? (
      <div className={styles.iconWrapper}>
        <GroupIcon size={resolvedIconSize} color={groupIconColor} />
      </div>
    ) : (
      <GroupIcon size={resolvedIconSize} color={groupIconColor} />
    );
  };

  const hasHeader = title || description || headerSmallContent;

  return (
    <section
      className={classNames(
        styles.section,
        compact && styles.sectionCompact,
        className,
      )}
    >
      {hasHeader && (
        <>
          <header className={classNames(styles.header, headerClassName)}>
            <div className={styles.headerLeft}>
              {title && (
                <h3
                  className={classNames(
                    styles.title,
                    compact && styles.titleCompact,
                  )}
                >
                  <span className={styles.titleWrapper}>
                    {renderIcon()}
                    <span className={styles.titleText}>{title}</span>
                  </span>
                </h3>
              )}
              {description && (
                <p
                  className={classNames(
                    styles.description,
                    compact && styles.descriptionCompact,
                  )}
                >
                  {description}
                </p>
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

      <div
        className={classNames(
          styles.content,
          compact && styles.contentCompact,
          contentClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
};

export default ContentSection;
