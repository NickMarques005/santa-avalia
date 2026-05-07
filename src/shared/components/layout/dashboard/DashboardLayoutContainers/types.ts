import { CSSProperties, ReactNode } from "react";

export type DashboardContainerGap = "sm" | "md" | "lg";

export interface DashboardContainerProps {
    children: ReactNode;
    className?: string;
    style?: CSSProperties;
    gap?: DashboardContainerGap;
    flex?: number | string;
}

export interface DashboardFlexibleContainerProps extends DashboardContainerProps {
    direction?: "row" | "column";
    align?: CSSProperties["alignItems"];
    justify?: CSSProperties["justifyContent"];
}