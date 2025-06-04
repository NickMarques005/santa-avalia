import { ReactNode } from "react";

export interface ToggleOption<T = string> {
    value: T;
    icon?: ReactNode;
    label?: string;
    ariaLabel?: string;
}