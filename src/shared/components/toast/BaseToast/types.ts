import { ReactNode } from "react";

export interface BaseToastProps {
    toastId: string;
    visible: boolean;
    onDismiss?: () => void;
    children: ReactNode;
    progressBarColor?: string;
    revealColor?: string;
}

export interface SharedToastProps {
    toastId: string;
    message: string;
    visible: boolean;
}