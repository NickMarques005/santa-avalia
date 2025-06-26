export interface BaseLogoAppProps {
    showLabel?: boolean;
    isLink?: boolean;
    variant?: 'default' | 'outline-red' | 'outline-white' | string;
    navigateTo?: () => void;
}