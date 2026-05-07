import React from "react";
import styles from "./DashboardCardSection.module.scss";
import { DashboardCardSectionProps } from "./types";
import DashboardSectionHeader from "../DashboardSectionHeader/DashboardSectionHeader";
import clsx from "clsx";

const DashboardCardSection: React.FC<DashboardCardSectionProps> = ({
  header,
  children,
  className,
  style,
  stretchContent = false,
}) => {
  return (
    <div
      className={clsx(
        styles.card,
        className,
        stretchContent && styles.stretchContent,
      )}
      style={style}
    >
      {header && <DashboardSectionHeader {...header} />}
      {children}
    </div>
  );
};

export default DashboardCardSection;
