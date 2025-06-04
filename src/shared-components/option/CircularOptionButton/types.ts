export interface CircularOptionButtonProps {
    iconName: string;
    iconSize: number;
    iconColor?: string;
    label: string;
    onClick?: () => void;
    selected?: boolean;
    variant?: string;
    className?: string;
    style?: React.CSSProperties;
}