import React from "react";
import clsx from "clsx";
import styles from "./DefaultSection.module.scss";
import { DefaultSectionProps } from "./types";

const DefaultSection: React.FC<DefaultSectionProps> = ({
  title,
  icon: Icon,
  iconColor = "#333",
  iconSize = 20,
  children,
  className,
  contentClassName,
  headerClassName,
}) => {
  return (
    <div className={clsx(styles.section, className)}>
      <div className={clsx(styles.sectionHeader, headerClassName)}>
        {Icon && <Icon size={iconSize} color={iconColor} />}
        <h3 className={styles.sectionTitle}>{title}</h3>
      </div>
      <div className={clsx(styles.sectionContent, contentClassName)}>
        {children}
      </div>
    </div>
  );
};

export default DefaultSection;
