import { ReactNode } from "react";
import { ProtectedUserRoleRoute } from "./ProtectedUserRoleRoute";
import { UserRole, UserRoleVariant } from "@/shared/types/auth/userRole.types";

interface ProtectedRouteWrapperProps {
  children: ReactNode;
  requiredRoles?: UserRole[];
  variant?: UserRoleVariant;
}

const ProtectedUserRoleRouteWrapper = ({
  children,
  variant,
  requiredRoles,
}: ProtectedRouteWrapperProps) => {
  return (
    <ProtectedUserRoleRoute variant={variant} requiredRoles={requiredRoles}>
      {children}
    </ProtectedUserRoleRoute>
  );
};

export default ProtectedUserRoleRouteWrapper;
