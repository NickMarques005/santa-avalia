import { IconType } from "react-icons";

export type AdminStatCardVariant = "blue" | "default";

export interface AdminStatCardItem {
    icon: IconType;
    title: string;
    value: string | number;
    label: string;
    detail: string;
    actionLabel: string;
    actionLink: string;
    variant: AdminStatCardVariant;
}