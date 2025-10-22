export interface AuthGuestButtonProps {
  onAuthToggle: () => void;
  isAuthOpen: boolean;
  variant?: "ghost" | "default";
  size?: "sm" | "md" | "lg";
}