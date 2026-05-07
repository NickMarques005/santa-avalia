import React from "react";
import styles from "./DashboardSectionHeader.module.scss";
import { DashboardSectionHeaderProps } from "./types";

const DashboardSectionHeader: React.FC<DashboardSectionHeaderProps> = ({
    title,
    subtitle,
    iconSlot,
    actionSlot,
    className,
}) => {
    return (
        <div className={`${styles.header} ${className ?? ""}`}>
            <div className={styles.left}>
                {iconSlot && <div className={styles.iconSlot}>{iconSlot}</div>}
                <div className={styles.titleContainer}>
                    <h3 className={styles.title}>{title}</h3>
                    {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
                </div>
            </div>

            {actionSlot && <div className={styles.actionSlot}>{actionSlot}</div>}
        </div>
    );
};

export default DashboardSectionHeader;