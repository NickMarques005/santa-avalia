export interface BaseMessageProps {
    iconName?: string;
    iconSize?: number;
    iconColor?: string;
    messageText: string;
    variant?: string;
    className?: string;
    style?: React.CSSProperties;
}