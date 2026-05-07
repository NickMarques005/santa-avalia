import { useEffect, useRef } from "react";
import { Navigate } from "react-router-dom";
import { useUser } from "@/app/contexts/global/user/UserContext";
import ErrorPaths from "@/shared/constants/paths/errorPaths";
import { UserRole, UserRoleVariant } from "@/shared/types/auth/userRole.types";
import WaitPage from "@/features/wait/pages/WaitPage";
import { useUserRouteVerification } from "@/app/contexts/global/user/UserRouteVerificationContext";
import { resolveUserAccess } from "@/shared/utils/permissions/userAccessPermissions";

interface ProtectedUserRoleRouteProps {
  children: React.ReactNode;
  requiredRoles?: UserRole[];
  variant?: UserRoleVariant;
}

export const ProtectedUserRoleRoute = ({
  children,
  requiredRoles,
  variant = "default",
}: ProtectedUserRoleRouteProps) => {
  const { user } = useUser();
  const { status, startVerification, finishVerification } = useUserRouteVerification();
  const verified = useRef(false);

  useEffect(() => {
    if (verified.current) return;
    verified.current = true;

    startVerification(
      variant,
      variant === "admin" ? "Validando acesso administrativo" : "Validando dados do usuário",
    );

    // Simulação — substituir pela chamada real ao backend futuramente
    const simulate = async () => {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      finishVerification();
    };

    simulate();
  }, []);

  if (status === "idle" || status === "verifying") {
    return <WaitPage />;
  }

  // Sem usuário autenticado — o AuthGuard já cuida disso antes,
  // mas garantimos o fallback aqui.
  if (!user) {
    return <Navigate to={ErrorPaths.ERROR_NOT_AUTHORIZED} replace />;
  }

  // 1. Verificação de status de acesso
  //    Isso ocorre antes da verificação de cargo — não adianta checar role
  //    se o usuário nem tem acesso ao app ainda.
  const accessResult = resolveUserAccess(user);
  if (!accessResult.allowed) {
    if (accessResult.external) {
      window.location.href = accessResult.redirectTo;
      return null;
    }
    return <Navigate to={accessResult.redirectTo} replace />;
  }

  // 2. Verificação de cargo para a rota específica.
  if (requiredRoles && !requiredRoles.includes(user.role)) {
    return <Navigate to={ErrorPaths.ERROR_NOT_AUTHORIZED} replace />;
  }

  return children;
};