import { IconType } from "react-icons";

export type OverviewInfoCardColorVariant = "red" | "wine" | "purple" | "blue";

export interface OverviewInfoCardSectionProps {
    icon: IconType;
    title: string;
    description: string;
    details: string;
    buttonLabel: string;
    onButtonClick: () => void;
    colorVariant: OverviewInfoCardColorVariant;
}