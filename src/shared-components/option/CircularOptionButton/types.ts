export interface CircularOptionButtonProps {
    iconName: string;
    iconSize?: number;
    iconColor?: string;
    label: string;
    onClick?: () => void;
    selected?: boolean;
    className?: string;
    style?: React.CSSProperties;
    positionVariant?: "up" | "down" | string;
    colorVariant?: "dark-red" | "white" | "default" | string;
}