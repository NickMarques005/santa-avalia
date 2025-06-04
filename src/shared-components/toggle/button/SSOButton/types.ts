import { SSOProvider } from "@/types/auth/authProvider";

export interface SSOButtonProps {
  onClick?: () => void;
  type?: "submit" | "reset" | "button";
  provider: SSOProvider;
  variant?: "default" | "admin";
  disabled?: boolean;
}
