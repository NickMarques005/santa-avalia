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
    showTitle?: boolean; // para exibir ou não o título
  title?: string; // texto do título
  titleColor?: "default" | "light" | "dark" | "custom";
}
