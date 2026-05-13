import { Navigate } from "react-router-dom";
import { useUser } from "@/app/contexts/global/user/UserContext";
import ErrorPaths from "@/shared/constants/paths/errorPaths";
import { UserRole } from "@/shared/types/auth/userRole.types";
import { resolveUserAccess } from "@/shared/utils/permissions/userAccessPermissions";

interface ProtectedUserRoleRouteProps {
  children: React.ReactNode;
  requiredRoles?: UserRole[];
}

export const ProtectedUserRoleRoute = ({
  children,
  requiredRoles,
}: ProtectedUserRoleRouteProps) => {
  const { user } = useUser();

  // Fallback defensivo
  if (!user) {
    return <Navigate to={ErrorPaths.ERROR_NOT_AUTHORIZED} replace />;
  }

  // Verifica status de acesso antes de checar cargo
  const accessResult = resolveUserAccess(user);
  if (!accessResult.allowed) {
    if (accessResult.external) {
      window.location.href = accessResult.redirectTo;
      return null;
    }
    return <Navigate to={accessResult.redirectTo} replace />;
  }

  // Verificação de cargo para a rota
  if (requiredRoles && !requiredRoles.includes(user.role)) {
    return <Navigate to={ErrorPaths.ERROR_NOT_AUTHORIZED} replace />;
  }

  return children;
};