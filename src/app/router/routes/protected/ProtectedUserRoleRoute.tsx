import { useUser } from "@/app/contexts/global/user/UserContext";
import ErrorPaths from "@/shared/constants/paths/errorPaths";
import { UserRole } from "@/shared/types/auth/userRole.types";
import { Navigate } from "react-router-dom";

interface ProtectedUserRoleRouteProps {
    children: React.ReactNode;
    requiredRoles?: UserRole[];
}

export const ProtectedUserRoleRoute = ({ children, requiredRoles }: ProtectedUserRoleRouteProps) => {
    const { user } = useUser();

    // Se o usuário estiver autenticado, mas não tiver o papel necessário
    if (user && requiredRoles && !requiredRoles.includes(user.role)) {
        return <Navigate to={ErrorPaths.ERROR_NOT_AUTHORIZED} replace />; // Redireciona para página de acesso negado
    }

    return <>{children}</>;
};