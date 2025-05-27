export interface NavigationLinkStructure {
    label: string;
    navigateTo: () => void;
    variant: string;
    toggleVariant?: string;
    isToggle?: boolean;
}