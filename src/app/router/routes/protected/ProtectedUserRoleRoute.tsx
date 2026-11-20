import { useRef } from "react";
import { Navigate } from "react-router-dom";
import { useUser } from "@/app/contexts/global/user/UserContext";
import ErrorPaths from "@/shared/constants/paths/errorPaths";
import { CompleteAppPaths } from "@/shared/constants/paths/app/appPaths";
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
  // Já liberou esta rota nesta montagem? Se o cargo cair com a tela aberta (rebaixamento ao vivo), a pessoa vai
  // para a Home — "não autorizado" fica só para quem chega sem permissão (ex.: URL digitada).
  const wasAllowedRef = useRef(false);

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
    return <Navigate to={wasAllowedRef.current ? CompleteAppPaths.HOME : ErrorPaths.ERROR_NOT_AUTHORIZED} replace />;
  }

  wasAllowedRef.current = true;
  return children;
};