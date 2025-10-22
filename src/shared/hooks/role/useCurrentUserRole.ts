import { useUser } from "@/app/contexts/global/user/UserContext";
import { rolePermissions, userHasPermissionBasedOnRole } from "@/shared/utils/permissions/userPermissions";

export function useCurrentUserRole() {
  const { user } = useUser();
  const role = user?.role ?? null;

  return {
    role,
    hasPermission: (permission: keyof typeof rolePermissions) =>
      role ? userHasPermissionBasedOnRole(role, permission) : false,
  };
}