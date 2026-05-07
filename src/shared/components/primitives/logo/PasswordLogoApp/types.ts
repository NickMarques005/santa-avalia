export type PasswordLogoVariant = "default" | "outline-white";

export interface PasswordLogoAppProps {
    isLink?: boolean;
    navigateTo?: () => void;
    variant?: PasswordLogoVariant;
    size?: number;
}
