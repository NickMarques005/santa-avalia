export interface DefaultButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | string;
    no_color?: boolean;
}