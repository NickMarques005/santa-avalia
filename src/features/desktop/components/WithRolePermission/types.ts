import { AppRolePermission } from "@/shared/constants/permissions/appRolePermissions";
import { ReactNode } from "react";

export interface WithRolePermissionProps {
  permission: AppRolePermission;
  children: ReactNode;
}