import { IconType } from "react-icons";

export type OverviewStatCardVariant = "red" | "default";

export interface OverviewStatCardItem {
    icon: IconType;
    title: string;
    value: string;
    label: string;
    detail: string;
    buttonLabel: string;
    onButtonClick: () => void;
    variant: OverviewStatCardVariant;
}