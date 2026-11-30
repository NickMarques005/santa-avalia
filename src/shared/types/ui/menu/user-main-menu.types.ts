import type { IconType } from "react-icons";
import { UserRole } from "../../auth/userRole.types";
export type UserMainOptionKey = "home" | "my-evaluations" | "my-events" | "settings" | "profile" | "logout" | "admin";
export interface UserMainOption {
  name: string;
  icon: IconType;
  key: UserMainOptionKey;
  allowedRoles?: UserRole[];
}