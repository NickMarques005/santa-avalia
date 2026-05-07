import React from "react";
import clsx from "clsx";
import styles from "./MidSection.module.scss";
import type { MidSectionProps } from "./types";

const MidSection: React.FC<MidSectionProps> = ({
  title,
  description,
  titleContainer,
  rightContent,
  children,
  className,
  contentClassName,
  headerClassName,
  variant = "default",
}) => {
  const hasHeader = !!(title || titleContainer || rightContent);

  return (
    <section className={clsx(styles.midSection, styles[variant], className)}>
      {hasHeader && (
        <div className={clsx(styles.sectionHeader, headerClassName)}>
          <div className={styles.headerLeft}>
            {titleContainer ? (
              <div className={styles.titleContainer}>{titleContainer}</div>
            ) : (
              title && (
                <div className={styles.titleContainer}>
                  <h3 className={styles.title}>{title}</h3>
                  {description && (
                    <p className={styles.description}>{description}</p>
                  )}
                </div>
              )
            )}
          </div>

          {rightContent && (
            <div className={styles.headerRight}>{rightContent}</div>
          )}
        </div>
      )}

      <div className={clsx(styles.content, contentClassName)}>{children}</div>
    </section>
  );
};

export default MidSection;
