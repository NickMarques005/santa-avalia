import { CSSProperties, ReactNode } from "react";

export interface DashboardGridItemProps {
    children: ReactNode;
    className?: string;
    style?: CSSProperties;
    colSpan?: number;
    rowSpan?: number;
    colStart?: number;
    rowStart?: number;
}