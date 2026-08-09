import React from "react";
import clsx from "clsx";
import { IconType } from "react-icons";
import styles from "./BaseAppHeader.module.scss";

export type BaseAppHeaderIconGradient = "red" | "violet" | "blue" | "green";

interface BaseAppHeaderProps {
  icon: IconType;
  title: string;
  subtitle?: string;
  iconGradient?: BaseAppHeaderIconGradient;
  children?: React.ReactNode;
  className?: string;
}

const BaseAppHeader: React.FC<BaseAppHeaderProps> = ({
  icon: Icon,
  title,
  subtitle,
  iconGradient = "red",
  children,
  className,
}) => {
  return (
    <div className={clsx(styles.pageHeader, className)}>
      <div className={styles.titleSection}>
        <div
          className={clsx(
            styles.iconContainer,
            styles[`gradient-${iconGradient}`],
          )}
        >
          <Icon size={22} color="#fff" />
        </div>
        <div className={styles.titleGroup}>
          <h1 className={styles.title}>{title}</h1>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
      </div>

      {children && <div className={styles.rightSlot}>{children}</div>}
    </div>
  );
};

export default BaseAppHeader;
