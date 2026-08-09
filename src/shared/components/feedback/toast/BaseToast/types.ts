import { ReactNode } from "react";

export interface BaseToastProps {
    toastId: string;
    visible: boolean;
    onDismiss?: () => void;
    children: ReactNode;
    progressBarColor?: string;
    progressColor?: string;
    borderColor?: string;
    dismissOnClick?: boolean;
}

export interface SharedToastProps {
    toastId: string;
    title?: string;
    message: string;
    visible: boolean;
}