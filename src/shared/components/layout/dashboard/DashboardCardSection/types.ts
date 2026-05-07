import { CSSProperties, ReactNode } from "react";
import { DashboardSectionHeaderProps } from "../DashboardSectionHeader/types";

export interface DashboardCardSectionProps {
    header?: DashboardSectionHeaderProps;
    children?: ReactNode;
    className?: string;
    style?: CSSProperties;
    stretchContent?: boolean;
}