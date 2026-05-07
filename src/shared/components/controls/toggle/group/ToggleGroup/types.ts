import { IconType } from "react-icons";

export interface ToggleOption {
    value: string | number | boolean;
    label?: string;
    icon?: IconType;
    ariaLabel?: string;
}

export interface ToggleGroupProps<T> {
    options: ToggleOption[];
    value: T;
    onChange: (value: ToggleOption["value"]) => void;
    buttonStyle?: React.CSSProperties;
    containerClassName?: string;
    toggleClassName?: string;
    variant?: "default" | "square" | "circle";
}