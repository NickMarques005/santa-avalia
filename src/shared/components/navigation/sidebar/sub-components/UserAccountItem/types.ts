export type UserAccountItemVariant = "default" | "admin";

export interface UserAccountItemProps {
  collapsed?: boolean;
  imageUri?: string | null;
  name?: string | null;
  email?: string | null;
  className?: string;
  onClick?: () => void;
  isActive?: boolean;
  badge?: React.ReactNode;
  variant?: UserAccountItemVariant;
}
