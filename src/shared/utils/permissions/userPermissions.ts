import { AppRolePermission } from "@/shared/constants/permissions/appRolePermissions";
import { UserRole } from "@/shared/types/auth/userRole.types";
import { UserData } from "@/features/user/types/user.types";

export const rolePermissions: Record<AppRolePermission, UserRole[]> = {
  CREATE_EVENT: ["gerente", "administrador"],
  DELETE_EVENT: ["administrador"],
  VIEW_FINANCIAL_DATA: ["administrador"],
  ACCESS_EVALUATION_PAGE: ["avaliador", "gerente", "administrador"],
  ACCESS_ADMIN_PANEL: ["administrador"],
};

export const userHasPermissionBasedOnRole = (role: UserRole, permission: AppRolePermission) => {
  const allowedRoles = rolePermissions[permission];
  return allowedRoles?.includes(role) ?? false;
}

export const userHasAllowedRole = (user: UserData | null, allowedRoles: UserRole[]) => {
  if(!user) return false;
  const userRole = user.role;
  return allowedRoles?.includes(userRole) ?? false;
}

export const userRoleIsAllowed = (role: UserRole, allowedRoles: UserRole[]) => {
  return allowedRoles?.includes(role) ?? false;
}

export const userHasManagementPermission = (user: UserData | null) => {
  return userHasAllowedRole(user, ["gerente", "administrador"]);
}
