export type LogoVariant = 'default' | 'outline-red' | 'outline-white';

export interface BaseLogoAppProps {
    showLabel?: boolean;
    isLink?: boolean;
    navigateTo?: () => void;
    variant?: LogoVariant;
    size?: number; // valor em pixels (largura e altura do logo)
}
