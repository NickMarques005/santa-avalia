import { CSSProperties, ReactNode } from "react";

export interface DashboardGridProps {
    children: ReactNode;
    className?: string;
    style?: CSSProperties;
    columns?: string;
    rows?: string;
    autoRows?: string;
    gap?: "sm" | "md" | "lg";
}