export interface AuthNavigationContainerProps {
    onAuthToggle: () => void;
    isAuthOpen: boolean;
    variant?: "ghost" | "light";
    size?: "sm" | "md" | "lg";
}