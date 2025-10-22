import { useUser } from "@/app/contexts/global/user/UserContext";
import { AppRolePermission } from "@/shared/constants/permissions/appRolePermissions";
import { userHasPermissionBasedOnRole } from "@/shared/utils/permissions/userPermissions";

export const useRoleHasPermission = (permission: AppRolePermission) => {
  const { user } = useUser();
  if (!user || !user.role) return false;
  return userHasPermissionBasedOnRole(user.role, permission);
};