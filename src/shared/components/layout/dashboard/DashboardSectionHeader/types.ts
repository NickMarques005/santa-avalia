import { ReactNode } from "react";

export interface DashboardSectionHeaderProps {
    title: string;
    subtitle?: string;
    iconSlot?: ReactNode;
    actionSlot?: ReactNode;
    className?: string;
}