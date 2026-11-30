import React from "react";
import clsx from "clsx";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import styles from "./LiveEventHeader.module.scss";
import type { LiveEventHeaderProps } from "./types";

const LiveEventHeader: React.FC<LiveEventHeaderProps> = ({ title, description, children, className }) => {
  const { isTabletOrLarger } = useResponsive();

  return (
    <header className={clsx(styles.header, className)}>
      <div className={styles.infoContainer}>
        <h2>{title}</h2>
        {description && isTabletOrLarger && (
          <div className={styles.infoDescription}>
            <span>{description}</span>
          </div>
        )}
      </div>

      {children && <div className={styles.actionsContainer}>{children}</div>}
    </header>
  );
};

export default LiveEventHeader;
