export interface BaseLogoAppProps {
    showLabel?: boolean;
    isLink?: boolean;
    type?: 'default' | 'outline-red' | 'outline-white';
    variant?: string;
    navigateTo?: () => void;
}