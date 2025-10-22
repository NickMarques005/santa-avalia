export interface BaseButtonProps {
    onClick?: () => void;
    textLabel: string;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
    loading?: boolean;
    style?: React.CSSProperties;
    variant?: "default" | "outlined" | "danger";
}