export type LogoVariant = 'default' | 'outline-red' | 'outline-white';

export interface BaseLogoAppProps {
    showLabel?: boolean;
    variant?: LogoVariant;
    size?: number; // valor em pixels (largura e altura do logo)
}
