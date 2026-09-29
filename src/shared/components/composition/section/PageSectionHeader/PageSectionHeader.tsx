import React from "react";
import clsx from "clsx";
import styles from "./PageSectionHeader.module.scss";
import { PageSectionHeaderProps } from "./types";
import { IconType } from "react-icons";

function isIconType(icon: IconType | React.ReactNode): icon is IconType {
  return typeof icon === "function";
}

const PageSectionHeader: React.FC<PageSectionHeaderProps> = ({
  title,
  description,
  icon,
  iconSize = 22,
  topContent,
  titleRight,
  rightContent,
  bottomContent,
  className,
  presence,
}) => {
  const renderIcon = () => {
    if (!icon) return null;
    if (isIconType(icon)) {
      const Icon = icon;
      return (
        <Icon size={iconSize} color="currentColor" className={styles.icon} />
      );
    }
    return <span className={styles.icon}>{icon}</span>;
  };

  return (
    <header className={clsx(styles.header, className)}>
      {presence && <div className={styles.presenceSlot}>{presence}</div>}

      {topContent && <div className={styles.topContent}>{topContent}</div>}

      <div className={styles.headerWrapper}>
        <div className={styles.titleGroup}>
          <div className={styles.titleRow}>
            {renderIcon()}
            <h1 className={styles.title}>{title}</h1>
            {titleRight && (
              <div className={styles.titleRight}>{titleRight}</div>
            )}
          </div>
          {description && <p className={styles.description}>{description}</p>}
        </div>

        {rightContent && (
          <div className={styles.rightContent}>{rightContent}</div>
        )}
      </div>

      {bottomContent && (
        <div className={styles.bottomContent}>{bottomContent}</div>
      )}
    </header>
  );
};

export default PageSectionHeader;
