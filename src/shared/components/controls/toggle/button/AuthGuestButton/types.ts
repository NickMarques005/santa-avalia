import { ButtonScheme, ButtonVariant } from "@/shared/types/components/toggle.types";

export interface AuthGuestButtonProps {
  onAuthToggle: () => void;
  isAuthOpen: boolean;
  variant?: ButtonVariant;
  scheme?: ButtonScheme;
  size?: "sm" | "md" | "lg";
}