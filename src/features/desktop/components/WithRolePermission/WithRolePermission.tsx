import { useCurrentUserRole } from "@/shared/hooks/role/useCurrentUserRole";
import { WithRolePermissionProps } from "./types";

const WithRolePermission = ({
  permission,
  children,
}: WithRolePermissionProps) => {
  const { hasPermission } = useCurrentUserRole();

  return hasPermission(permission) ? <>{children}</> : null;
};

export default WithRolePermission;
