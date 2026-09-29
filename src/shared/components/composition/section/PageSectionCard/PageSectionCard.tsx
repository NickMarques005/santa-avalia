import React from "react";
import clsx from "clsx";
import styles from "./PageSectionCard.module.scss";
import { PageSectionCardProps } from "./types";

const PageSectionCard: React.FC<PageSectionCardProps> = ({
  children,
  title,
  description,
  icon: Icon,
  iconSize = 18,
  showIconWrapper = true,
  headerRight,
  hasDivider = true,
  variant = "default",
  className,
  contentClassName,
  headerClassName,
  style,
  padding,
}) => {
  const hasHeader = !!(title || description || headerRight);

  const inlineStyle: React.CSSProperties = {
    ...style,
    ...(padding ? { padding } : {}),
  };

  return (
    <div className={clsx(styles.card, styles[`variant-${variant}`], className)} style={inlineStyle}>
      {hasHeader && (
        <div className={clsx(styles.header, headerClassName, hasDivider && styles.headerDivider)}>
          <div className={styles.headerLeft}>
            {title && (
              <h3 className={styles.title}>
                {Icon && (
                  showIconWrapper ? (
                    <div className={styles.iconWrapper}>
                      <Icon size={iconSize} color="currentColor" />
                    </div>
                  ) : (
                    <Icon size={iconSize} color="currentColor" />
                  )
                )}
                <span>{title}</span>
              </h3>
            )}
            {description && (
              <p className={styles.description}>{description}</p>
            )}
          </div>

          {headerRight && (
            <div className={styles.headerRight}>{headerRight}</div>
          )}
        </div>
      )}

      <div className={clsx(styles.content, contentClassName)}>
        {children}
      </div>
    </div>
  );
};

export default PageSectionCard;