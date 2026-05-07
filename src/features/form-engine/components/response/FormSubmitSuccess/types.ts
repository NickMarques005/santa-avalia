import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";
import { IconType } from "react-icons";

export interface FormSubmitSuccessScoreData {
    earned: number;
    max: number;
    color?: string;
    size?: number;
}

export interface FormSubmitSuccessProps {
    title?: string;
    description?: string;
    themeColor?: FormThemeColor;
    scoreData?: FormSubmitSuccessScoreData;

    // Botão principal (opcional)
    primaryButtonLabel?: string;
    onPrimaryButtonClick?: () => void;
    primaryButtonIcon?: IconType;

    // Botão secundário (opcional)
    secondaryButtonLabel?: string;
    onSecondaryButtonClick?: () => void;
    secondaryButtonIcon?: IconType;

    seeResultsButtonLabel?: string;
    seeResults?: boolean;
    onSeeResultsClick?: () => void;

    className?: string;
}