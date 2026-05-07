import { IconType } from "react-icons";

export interface StatsCardProps {
    icon: IconType;
    title: string;
    value: string;
    label: string;
    detail: string;
    buttonLabel: string;
    onButtonClick: () => void;
    variant: "red" | "default";
}