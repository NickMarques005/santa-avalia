import { UserRole } from "../../auth/userRole.types";
export type UserMainOptionKey = "home" | "my-evaluations" | "my-events" | "settings" | "profile" | "logout" | "admin";
export interface UserMainOption {
  name: string;
  icon: ReactNode;
  key: UserMainOptionKey;
  allowedRoles?: UserRole[];
}