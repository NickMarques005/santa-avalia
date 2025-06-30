type ThemeVariant = "default" | "admin";

export interface BaseInputFieldProps
    extends React.InputHTMLAttributes<HTMLInputElement> {
    iconLeftName?: string;
    onIconLeftPress?: () => void;
    iconRightName?: string;
    onIconRightPress?: () => void;
    iconSize?: number;
    iconColor?: string;
    variant?: string;
    theme?: ThemeVariant;
}
