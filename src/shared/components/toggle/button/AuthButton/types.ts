import { UserRole } from "@/shared/types/auth/userRole.types";

export interface AuthButtonProps {
  style?: React.CSSProperties;
  onClick?: () => void;
  textLabel: string;
  type?: "submit" | "reset" | "button";
  userRole: UserRole;
  disabled?: boolean;
  loading?: boolean;
}