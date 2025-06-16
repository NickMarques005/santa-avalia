import { UserRole } from "@shared/types/auth/userRole";

export interface AuthButtonProps {
  style?: React.CSSProperties;
  onClick?: () => void;
  textLabel: string;
  type?: "submit" | "reset" | "button";
  userRole: UserRole;
  disabled?: boolean;
  loading?: boolean;
}