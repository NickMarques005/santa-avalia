import React from "react";
import styles from "./DashboardLayoutContainers.module.scss";
import { DashboardContainerProps, DashboardFlexibleContainerProps } from "./types";

export const DashboardRowContainer: React.FC<DashboardContainerProps> = ({
    children,
    className,
    style,
    gap = "md",
    flex,
}) => (
    <div
        className={`${styles.row} ${styles[`gap-${gap}`]} ${className ?? ""}`}
        style={{ flex, minWidth: 0, ...style }}
    >
        {children}
    </div>
);

export const DashboardColumnContainer: React.FC<DashboardContainerProps> = ({
    children,
    className,
    style,
    gap = "md",
    flex,
}) => (
    <div
        className={`${styles.column} ${styles[`gap-${gap}`]} ${className ?? ""}`}
        style={{ flex, minWidth: 0, ...style }}
    >
        {children}
    </div>
);

export const DashboardFlexibleContainer: React.FC<DashboardFlexibleContainerProps> = ({
    children,
    className,
    style,
    gap = "md",
    flex,
    direction = "column",
    align,
    justify,
}) => (
    <div
        className={`${styles.flexible} ${styles[`gap-${gap}`]} ${styles[`dir-${direction}`]} ${className ?? ""}`}
        style={{
            flex,
            minWidth: 0,
            alignItems: align,
            justifyContent: justify,
            ...style,
        }}
    >
        {children}
    </div>
);